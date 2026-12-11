export function metaValue<T>(meta: unknown, key: string, fallback: T): T {
  if (meta && typeof meta === 'object' && key in meta) {
    return (meta as Record<string, T>)[key] ?? fallback;
  }
  return fallback;
}
