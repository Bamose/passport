import {
  type AuditEntry,
  markSynced,
  readAuditLog,
  verifyAuditChain,
} from '@/services/audit-log';
import { submitCheck } from '@/services/check-sync-api';

export type AuditSyncResult = {
  uploaded: number;
  pending: number;
  simulated: number;
  rejected: number;
};

const ACK_BATCH_SIZE = 10;

let activeSync: Promise<AuditSyncResult> | null = null;
let queuedSync: Promise<AuditSyncResult> | null = null;

async function assertChainIntact() {
  const broken = await verifyAuditChain();
  if (broken !== -1) {
    throw new Error(
      `Audit chain is inconsistent at record ${broken + 1}. Contact an administrator.`,
    );
  }
}

async function flushAcks(acked: string[]) {
  if (acked.length > 0) {
    await markSynced(acked.splice(0));
  }
}

async function uploadPending(entries: AuditEntry[]): Promise<AuditSyncResult> {
  const result = { uploaded: 0, pending: 0, simulated: 0, rejected: 0 };
  const acked: string[] = [];
  let serviceUnavailable = false;
  try {
    for (const { synced: _synced, ...record } of entries) {
      if (serviceUnavailable) {
        result.pending += 1;
        continue;
      }
      const outcome = await submitCheck(record);
      if (outcome.synced) {
        acked.push(record.hash);
        result.uploaded += 1;
      } else if (outcome.reason === 'simulation') {
        result.simulated += 1;
      } else if (outcome.reason === 'rejected') {
        result.rejected += 1;
      } else {
        serviceUnavailable = true;
        result.pending += 1;
      }
      if (acked.length >= ACK_BATCH_SIZE) {
        await flushAcks(acked);
      }
    }
  } finally {
    await flushAcks(acked);
  }
  return result;
}

async function runSync() {
  const pending = (await readAuditLog()).filter((entry) => !entry.synced);
  if (pending.length === 0) {
    return { uploaded: 0, pending: 0, simulated: 0, rejected: 0 };
  }
  await assertChainIntact();
  return await uploadPending(pending);
}

function startSync() {
  activeSync = runSync().finally(() => {
    activeSync = null;
  });
  return activeSync;
}

export function syncPendingChecks(): Promise<AuditSyncResult> {
  if (!activeSync) {
    return startSync();
  }
  queuedSync ??= activeSync
    .catch(() => undefined)
    .then(() => {
      queuedSync = null;
      return activeSync ?? startSync();
    });
  return queuedSync;
}
