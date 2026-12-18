export function errorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }
  if (error && typeof error === 'object' && 'error' in error) {
    return String(error.error);
  }
  if (typeof error === 'string' && error.trim()) {
    return error.trim();
  }
  return 'Request failed';
}
