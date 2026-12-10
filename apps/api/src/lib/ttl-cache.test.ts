import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createTtlCache } from './ttl-cache';

test('caches values until they expire', async () => {
  let clock = 0;
  let loads = 0;
  const cached = createTtlCache<number>(100, () => clock);
  const load = () => {
    loads += 1;
    return Promise.resolve(loads);
  };
  assert.equal(await cached('a', load), 1);
  assert.equal(await cached('a', load), 1);
  clock = 101;
  assert.equal(await cached('a', load), 2);
  assert.equal(loads, 2);
});

test('never caches a missing value', async () => {
  let loads = 0;
  const cached = createTtlCache<string>(1000);
  const load = () => {
    loads += 1;
    return Promise.resolve(null);
  };
  assert.equal(await cached('a', load), null);
  assert.equal(await cached('a', load), null);
  assert.equal(loads, 2);
});
