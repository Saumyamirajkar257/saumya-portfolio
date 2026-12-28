export type Store = {
  get: (key: string) => Promise<string | null>;
  put: (key: string, data: string, options: { expirationTtl: number }) => Promise<void>;
  list: (options: {
    prefix: string;
    limit: number;
    cursor?: string;
  }) => Promise<{ keys: { name: string }[]; cursor?: string }>;
  delete: (key: string) => Promise<void>;
};
export type Context = { request: Request; env: { INBOX?: Store } };
export const reply = (status: number, data: object = { ok: false }) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    },
  });
export function sameOrigin(request: Request) {
  const url = new URL(request.url);
  return (
    (url.protocol === "https:" || ["localhost", "127.0.0.1"].includes(url.hostname)) &&
    request.headers.get("origin") === url.origin &&
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() === "application/json"
  );
}
export async function jsonBody(request: Request, limit: number) {
  const reader = request.body?.getReader();
  if (!reader || Number(request.headers.get("content-length")) > limit) return null;
  let size = 0,
    body = "";
  const decoder = new TextDecoder("utf-8", { fatal: true });
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch {
    return null;
  }
}
export async function digest(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}
// Bounded per-isolate guard before storage. KV cooldowns also span isolates.
const counters = new Map<string, number>();
export function permit(ip: string, max: number) {
  const key = ip + ":" + Math.floor(Date.now() / 60000);
  if (counters.size >= 4096 && !counters.has(key)) counters.delete(counters.keys().next().value!);
  const count = (counters.get(key) || 0) + 1;
  counters.set(key, count);
  return count <= max;
}
