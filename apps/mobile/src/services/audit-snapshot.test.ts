import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';

import {
  assertAuditCapacity,
  decodeAuditSnapshot,
  encodeAuditSnapshot,
  MAX_LOCAL_AUDIT_RECORDS,
  MAX_PENDING_AUDIT_RECORDS,
  newestAuditSnapshot,
} from './audit-snapshot';

const digest = async (value: string) =>
  createHash('sha256').update(value).digest('hex');

test('recovers the last committed snapshot when an attempted next write is incomplete', async () => {
  const previous = await encodeAuditSnapshot(
    { revision: 2, entries: [{ id: 'one' }] },
    digest,
  );
  const recovered = await newestAuditSnapshot([null, previous], digest);
  assert.deepEqual(recovered, { revision: 2, entries: [{ id: 'one' }] });
});

test('prefers the newest committed snapshot and refuses corrupted or conflicting slots', async () => {
  const first = await encodeAuditSnapshot(
    { revision: 1, entries: ['one'] },
    digest,
  );
  const second = await encodeAuditSnapshot(
    { revision: 2, entries: ['one', 'two'] },
    digest,
  );
  assert.deepEqual(await newestAuditSnapshot([first, second], digest), {
    revision: 2,
    entries: ['one', 'two'],
  });
  await assert.rejects(
    decodeAuditSnapshot(second.replace('two', 'bad'), digest),
    /damaged/,
  );
  await assert.rejects(newestAuditSnapshot([first, '{'], digest), /damaged/);
  await assert.rejects(
    newestAuditSnapshot([second, second], digest),
    /conflicting/,
  );
});

test('queue capacity blocks new decisions instead of dropping previous records', () => {
  const pending = Array.from({ length: MAX_PENDING_AUDIT_RECORDS }, () => ({
    synced: false,
  }));
  assert.doesNotThrow(() => assertAuditCapacity(pending));
  assert.throws(
    () => assertAuditCapacity([...pending, { synced: false }]),
    /queue is full/,
  );
  const history = Array.from({ length: MAX_LOCAL_AUDIT_RECORDS + 1 }, () => ({
    synced: true,
  }));
  assert.throws(() => assertAuditCapacity(history), /storage is full/);
});
