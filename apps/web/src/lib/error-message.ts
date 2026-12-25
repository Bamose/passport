const issueMessage = (error: object) =>
  'issues' in error && Array.isArray(error.issues)
    ? error.issues.find((issue) => typeof issue?.message === 'string')?.message
    : undefined;

export function errorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }
  if (error && typeof error === 'object' && 'error' in error) {
    return String(issueMessage(error) ?? error.error);
  }
  if (typeof error === 'string' && error.trim()) {
    return error.trim();
  }
  return 'Request failed';
}
