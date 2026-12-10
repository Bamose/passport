export type Snapshot<T> = { revision: number; entries: T[] };
type Digest = (value: string) => Promise<string>;

const FORMAT = 'photo-check-audit-v1';

export async function encodeAuditSnapshot<T>(
  snapshot: Snapshot<T>,
  digest: Digest,
) {
  const payload = JSON.stringify({ format: FORMAT, ...snapshot });
  return JSON.stringify({ payload, checksum: await digest(payload) });
}

export async function decodeAuditSnapshot<T>(
  raw: string,
  digest: Digest,
): Promise<Snapshot<T>> {
  try {
    const envelope: unknown = JSON.parse(raw);
    if (typeof envelope !== 'object' || envelope === null) {
      throw new Error();
    }
    const { payload, checksum } = envelope as Record<string, unknown>;
    if (typeof payload !== 'string' || typeof checksum !== 'string') {
      throw new Error();
    }
    if ((await digest(payload)) !== checksum) {
      throw new Error();
    }
    const data: unknown = JSON.parse(payload);
    if (typeof data !== 'object' || data === null) {
      throw new Error();
    }
    const { format, revision, entries } = data as Record<string, unknown>;
    if (
      format !== FORMAT ||
      !Number.isSafeInteger(revision) ||
      Number(revision) < 1
    ) {
      throw new Error();
    }
    if (!Array.isArray(entries)) {
      throw new Error();
    }
    return { revision: Number(revision), entries: entries as T[] };
  } catch {
    throw new Error(
      'A committed audit snapshot is damaged. Stop and contact an administrator.',
    );
  }
}

export async function newestAuditSnapshot<T>(
  slots: (string | null)[],
  digest: Digest,
) {
  const snapshots: Snapshot<T>[] = [];
  for (const raw of slots) {
    if (raw !== null) {
      snapshots.push(await decodeAuditSnapshot<T>(raw, digest));
    }
  }
  snapshots.sort((a, b) => b.revision - a.revision);
  if (
    snapshots.length > 1 &&
    snapshots[0]?.revision === snapshots[1]?.revision
  ) {
    throw new Error(
      'Audit snapshots have conflicting revisions. Contact an administrator.',
    );
  }
  return snapshots[0] ?? null;
}

export const MAX_PENDING_AUDIT_RECORDS = 1000;
export const MAX_LOCAL_AUDIT_RECORDS = 5000;
export const MAX_AUDIT_SNAPSHOT_CHARACTERS = 10_000_000;

export function assertAuditCapacity<T extends { synced: boolean }>(
  entries: T[],
) {
  if (entries.length > MAX_LOCAL_AUDIT_RECORDS) {
    throw new Error(
      'Local audit storage is full. Contact an administrator before another check.',
    );
  }
  if (
    entries.filter((entry) => !entry.synced).length > MAX_PENDING_AUDIT_RECORDS
  ) {
    throw new Error(
      'The pending audit queue is full. Sync records or contact an administrator.',
    );
  }
  if (JSON.stringify(entries).length > MAX_AUDIT_SNAPSHOT_CHARACTERS) {
    throw new Error(
      'Local audit storage is full. Contact an administrator before another check.',
    );
  }
}
