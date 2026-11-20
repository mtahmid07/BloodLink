export function dbErrorCode(e: unknown): string | undefined {
  const err = e as { code?: string; driverError?: { code?: string } };
  return err.code ?? err.driverError?.code;
}
