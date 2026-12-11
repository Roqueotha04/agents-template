const DEFAULT_APP_BASE_URL = "http://localhost:3000";

export function buildAppUrl(path: string): string {
  const baseUrl = (process.env.APP_BASE_URL ?? DEFAULT_APP_BASE_URL).replace(/\/+$/, "");
  return `${baseUrl}${path}`;
}
