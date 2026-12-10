import assert from 'node:assert/strict';
import test from 'node:test';

import { createAuditWriteQueue } from './audit-write-queue';

test('concurrent read-modify-write operations preserve both changes', async () => {
  const enqueue = createAuditWriteQueue();
  const stored = [{ id: 'first', synced: false }];
  const append = enqueue(async () => {
    const snapshot = stored.map((entry) => ({ ...entry }));
    await new Promise((resolve) => setTimeout(resolve, 10));
    snapshot.push({ id: 'second', synced: false });
    stored.splice(0, stored.length, ...snapshot);
  });
  const acknowledge = enqueue(() => {
    const snapshot = stored.map((entry) => ({ ...entry }));
    const first = snapshot[0];
    assert.ok(first);
    first.synced = true;
    stored.splice(0, stored.length, ...snapshot);
    return Promise.resolve();
  });
  await Promise.all([append, acknowledge]);
  assert.deepEqual(stored, [
    { id: 'first', synced: true },
    { id: 'second', synced: false },
  ]);
});

test('a failed write does not block later writes', async () => {
  const enqueue = createAuditWriteQueue();
  const failed = enqueue(() => Promise.reject(new Error('disk full')));
  const next = enqueue(() => Promise.resolve('saved'));
  await assert.rejects(failed, /disk full/);
  assert.equal(await next, 'saved');
});
