export function engineLabel(version: string | null, simulated: boolean) {
  const name = version ?? 'unknown';
  return simulated ? `Simulated (${name})` : name;
}
