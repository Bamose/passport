export function createTtlCache<T>(ttlMs: number, now = () => Date.now()) {
  const entries = new Map<string, { value: T; expiresAt: number }>();
  return async (key: string, load: () => Promise<T | null>) => {
    const hit = entries.get(key);
    if (hit && hit.expiresAt > now()) {
      return hit.value;
    }
    const value = await load();
    if (value === null) {
      entries.delete(key);
      return null;
    }
    entries.set(key, { value, expiresAt: now() + ttlMs });
    return value;
  };
}
