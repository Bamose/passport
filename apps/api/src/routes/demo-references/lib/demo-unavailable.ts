export function demoUnavailable(message: string) {
  return {
    status: 'unavailable',
    simulated: true,
    source: 'simulated-specimen',
    message,
  } as const;
}
