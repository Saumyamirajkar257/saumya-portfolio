import { validate } from "../../lib/contact.ts";
import { jsonBody, sameOrigin, reply, permit, digest, type Context } from "../../lib/edge.ts";

export async function onRequest({ request, env }: Context) {
  if (request.method !== "POST") return reply(405);
  if (!sameOrigin(request)) return reply(403);
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  if (!permit("write:" + ip, 8)) return reply(429);
  const raw = await jsonBody(request, 10000);
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return reply(400);
  const { website, elapsed, ...fields } = raw;
  const clean = validate(fields);
  if (
    website !== "" ||
    !Number.isSafeInteger(elapsed) ||
    elapsed < 800 ||
    !clean ||
    Object.keys(clean.issues).length
  )
    return reply(422);
  const store = env.INBOX;
  if (!store) return reply(503);
  try {
    const now = Date.now();
    const bucket = await digest(ip + ":" + Math.floor(now / 86400000));
    const body = JSON.stringify(clean.value);
    const repeat = "repeat:" + (await digest(body));
    if ((await store.get("limit:" + bucket)) || (await store.get(repeat))) return reply(429);
    await store.put("limit:" + bucket, "1", { expirationTtl: 90 });
    const key = "msg:" + (9999999999999 - now) + ":" + crypto.randomUUID();
    await store.put(key, JSON.stringify({ ...clean.value, created: now, handled: false }), {
      expirationTtl: 30 * 86400,
    });
    await store
      .put(repeat, "1", { expirationTtl: 600 })
      .catch(() => console.warn("contact:duplicate-guard"));
    return reply(201, { ok: true });
  } catch {
    console.error("contact:storage");
    return reply(503);
  }
}
