const UNIQUE_VIOLATION_CODE = "23505";

function readErrorCode(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  if ("code" in error && typeof error.code === "string") return error.code;
  if ("cause" in error) return readErrorCode(error.cause);
  return undefined;
}

export function isUniqueViolation(error: unknown): boolean {
  return readErrorCode(error) === UNIQUE_VIOLATION_CODE;
}

const CHECK_VIOLATION_CODE = "23514";

export function isCheckViolation(error: unknown): boolean {
  return readErrorCode(error) === CHECK_VIOLATION_CODE;
}
