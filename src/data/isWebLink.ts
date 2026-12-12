/** CMS destinations must be absolute web URLs, including legacy HTTP links. */
export function isWebLink(value: unknown): boolean {
  if (typeof value !== "string") return false;
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}
