function pgCode(error: unknown): string | undefined {
  if (!(error && typeof error === 'object')) {
    return;
  }
  if ('code' in error && typeof error.code === 'string') {
    return error.code;
  }
  if ('cause' in error) {
    return pgCode(error.cause);
  }
}

export function isUniqueViolation(error: unknown) {
  return pgCode(error) === '23505';
}
