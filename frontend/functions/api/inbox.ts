import { jsonBody, permit, reply, sameOrigin, type Context } from "../../lib/edge.ts";
const check =
  "https://firestore.googleapis.com/v1/projects/saumya-portfolio-2026/databases/(default)/documents:runQuery";
export async function onRequest({ request, env }: Context) {
  if (request.method !== "POST") return reply(405);
  if (!sameOrigin(request)) return reply(403);
  const auth = request.headers.get("Authorization");
  if (!auth || !/^Bearer [\w.\-]{100,4096}$/.test(auth)) return reply(401);
  if (!permit("inbox:" + request.headers.get("CF-Connecting-IP"), 30)) return reply(429);
  const store = env.INBOX;
  if (!store) return reply(503);
  const body = await jsonBody(request, 1500);
  if (!body || typeof body !== "object" || Array.isArray(body)) return reply(400);
  const hasId =
    typeof body.id === "string" &&
    /^msg:\d{13}:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(body.id);
  const valid =
    body.action === "list"
      ? (body.cursor === undefined || typeof body.cursor === "string") &&
        Object.keys(body).every((k) => k === "action" || k === "cursor")
      : hasId &&
        (body.action === "delete"
          ? Object.keys(body).length === 2
          : body.action === "mark" &&
            typeof body.handled === "boolean" &&
            Object.keys(body).length === 3);
  if (!valid) return reply(400);
  try {
    // Firestore validates the Firebase ID token and applies the verified owner rule.
    const granted = await fetch(check, {
      method: "POST",
      body: JSON.stringify({
        structuredQuery: { from: [{ collectionId: "ownerCheck" }], limit: 1 },
      }),
      headers: { Authorization: auth, "Content-Type": "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(4500),
    });
    if (granted.status !== 200) return reply(403);
    const rows = await granted.json();
    if (!Array.isArray(rows) || !rows.length || rows.some((row) => !row.readTime || row.error))
      return reply(403);
    if (body.action === "list") {
      const { keys, cursor } = await store.list({
        prefix: "msg:",
        limit: 20,
        cursor: body.cursor || undefined,
      });
      const items = await Promise.all(
        keys.map(async ({ name }) => {
          const value = await store.get(name);
          return value ? { id: name, ...JSON.parse(value) } : null;
        }),
      );
      console.info("inbox:list");
      return reply(200, { items: items.filter(Boolean), cursor });
    }
    if (body.action === "delete") await store.delete(body.id);
    else if (body.action === "mark" && typeof body.handled === "boolean") {
      const m = await store.get(body.id);
      if (!m) return reply(404);
      const item = JSON.parse(m);
      const ttl = Math.floor((item.created - Date.now()) / 1000) + 30 * 86400;
      if (ttl < 60) return reply(410);
      await store.put(body.id, JSON.stringify({ ...item, handled: body.handled }), {
        expirationTtl: ttl,
      });
    } else return reply(400);
    console.info("inbox:" + body.action);
    return reply(200, { ok: true });
  } catch {
    console.error("inbox:unavailable");
    return reply(503);
  }
}
