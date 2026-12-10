import { type CreateCheck, checkFieldsSchema } from '@photo-check/contracts';
import { CryptoDigestAlgorithm, digestStringAsync } from 'expo-crypto';
import { File, Paths } from 'expo-file-system';
import { z } from 'zod';

import {
  assertAuditCapacity,
  decodeAuditSnapshot,
  encodeAuditSnapshot,
  newestAuditSnapshot,
} from './audit-snapshot';
import { createAuditWriteQueue } from './audit-write-queue';

export type AuditEntry = CreateCheck & { synced: boolean };

const logFile = new File(Paths.document, 'audit-log.json');
const slotA = new File(Paths.document, 'audit-log-a.json');
const slotB = new File(Paths.document, 'audit-log-b.json');
const auditEntrySchema = checkFieldsSchema.extend({ synced: z.boolean() });

const withWriteLock = createAuditWriteQueue();

export function sha256(value: string) {
  return digestStringAsync(CryptoDigestAlgorithm.SHA256, value);
}

async function readSnapshot(): Promise<{
  revision: number;
  entries: AuditEntry[];
}> {
  const slots: (string | null)[] = [];
  for (const slot of [slotA, slotB]) {
    slots.push(slot.exists ? await slot.text() : null);
  }
  const snapshot = await newestAuditSnapshot<unknown>(slots, sha256);
  if (snapshot) {
    const parsed = z.array(auditEntrySchema).safeParse(snapshot.entries);
    if (!parsed.success) {
      throw new Error(
        'A committed audit snapshot has invalid records. Contact an administrator.',
      );
    }
    return { revision: snapshot.revision, entries: parsed.data };
  }
  if (!logFile.exists) {
    return { revision: 0, entries: [] };
  }
  try {
    return {
      revision: 0,
      entries: z
        .array(auditEntrySchema)
        .parse(JSON.parse(await logFile.text())),
    };
  } catch {
    throw new Error(
      'The legacy audit log is unreadable. Contact an administrator.',
    );
  }
}

export async function readAuditLog(): Promise<AuditEntry[]> {
  return (await readSnapshot()).entries;
}

async function writeSnapshot(revision: number, entries: AuditEntry[]) {
  if (!Number.isSafeInteger(revision) || revision < 1) {
    throw new Error(
      'Audit snapshot version is invalid. Contact an administrator.',
    );
  }
  const content = await encodeAuditSnapshot({ revision, entries }, sha256);
  const pendingFile = new File(Paths.document, 'audit-log-pending.json');
  if (pendingFile.exists) {
    pendingFile.delete();
  }
  pendingFile.write(content);
  await decodeAuditSnapshot<AuditEntry>(await pendingFile.text(), sha256);
  const destination = revision % 2 === 1 ? slotA : slotB;
  if (destination.exists) {
    destination.delete();
  }
  pendingFile.move(destination);
  await decodeAuditSnapshot<AuditEntry>(await destination.text(), sha256);
}

function chainPayload(entry: Omit<CreateCheck, 'hash'>) {
  const { prevHash, ...rest } = entry;
  return JSON.stringify({ prevHash, rest });
}

export function appendToAuditLog(
  entry: Omit<CreateCheck, 'hash' | 'prevHash'>,
): Promise<CreateCheck> {
  return withWriteLock(async () => {
    const { revision, entries: log } = await readSnapshot();
    const broken = await findBrokenLink(log);
    if (broken !== -1) {
      throw new Error(
        `Audit chain is inconsistent at record ${broken + 1}. Contact an administrator.`,
      );
    }
    const existing = log.find((item) => item.clientId === entry.clientId);
    if (existing) {
      throw new Error('An audit record with this client ID already exists.');
    }
    const prevHash = log.at(-1)?.hash ?? null;
    const hash = await sha256(chainPayload({ ...entry, prevHash }));
    const record: CreateCheck = { ...entry, prevHash, hash };

    const updated = [...log, { ...record, synced: false }];
    assertAuditCapacity(updated);
    await writeSnapshot(revision + 1, updated);
    return record;
  });
}

export function markSynced(hashes: string[]) {
  const acked = new Set(hashes);
  return withWriteLock(async () => {
    const { revision, entries: log } = await readSnapshot();
    const broken = await findBrokenLink(log);
    if (broken !== -1) {
      throw new Error(
        `Audit chain is inconsistent at record ${broken + 1}. Contact an administrator.`,
      );
    }
    if (log.filter((item) => acked.has(item.hash)).length !== acked.size) {
      throw new Error('The synced audit record is missing from the local log.');
    }
    await writeSnapshot(
      revision + 1,
      log.map((item) =>
        acked.has(item.hash) ? { ...item, synced: true } : item,
      ),
    );
  });
}

async function findBrokenLink(log: AuditEntry[]) {
  let prevHash: string | null = null;
  for (const [index, item] of log.entries()) {
    const { hash, synced: _synced, ...rest } = item;
    const expected = await sha256(chainPayload({ ...rest, prevHash }));
    if (item.prevHash !== prevHash || expected !== hash) {
      return index;
    }
    prevHash = hash;
  }
  return -1;
}

export async function verifyAuditChain() {
  return findBrokenLink(await readAuditLog());
}
