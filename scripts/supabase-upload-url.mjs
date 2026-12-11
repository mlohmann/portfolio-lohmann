/** Validate the API destination before attaching a server secret. */
export function uploadBaseUrl(value) {
  if (!value) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL in .env.local.");
  const url = new URL(value);
  const localHttp = url.protocol === "http:" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if ((!localHttp && url.protocol !== "https:") || url.username || url.password ||
      url.search || url.hash) {
    throw new Error("Use a Supabase HTTPS endpoint or a local HTTP endpoint without credentials, query, or fragment.");
  }
  return url.href.replace(/\/+$/, "");
}
