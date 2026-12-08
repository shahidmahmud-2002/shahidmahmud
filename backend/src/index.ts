import { validateInquiry } from "../../lib/inquiry";
import { admin } from "./admin";
import { notify, retryNotifications } from "./mail";
import type { Env } from "./types";
async function accept(request: Request, env: Env, ctx: ExecutionContext) {
  const origin = request.headers.get("Origin");
  const allow = env.SITE_ORIGINS.split(",").map((x) => x.trim());
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  const json = (body: object, status: number) =>
    Response.json(body, { status, headers });
  if (
    origin &&
    !allow.includes(origin) &&
    origin !== new URL(request.url).origin
  )
    return json({ error: "Invalid request origin." }, 403);
  if (origin) headers["Access-Control-Allow-Origin"] = origin;
  if (request.method === "OPTIONS")
    return new Response(null, {
      status: 204,
      headers: {
        ...headers,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  if (request.method !== "POST")
    return json({ error: "Method not allowed." }, 405);
  if (!request.headers.get("Content-Type")?.startsWith("application/json"))
    return json({ error: "JSON is required." }, 415);
  if (
    !(
      await env.FORM_LIMIT.limit({
        key: request.headers.get("cf-connecting-ip") || "local",
      })
    ).success
  )
    return json({ error: "Too many attempts. Please try again shortly." }, 429);
  const reader = request.body?.getReader();
  if (!reader) return json({ error: "Invalid request body." }, 400);
  let raw: Record<string, unknown>;
  try {
    let bytes = 0;
    const chunks: Uint8Array[] = [];
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      bytes += part.value.byteLength;
      if (bytes > 49152) {
        await reader.cancel();
        return json({ error: "Invalid request body." }, 413);
      }
      chunks.push(part.value);
    }
    raw = JSON.parse(await new Blob(chunks).text());
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw Error();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }
  const id = raw.requestId;
  if (
    raw.companyFax ||
    typeof id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id,
    )
  )
    return json({ error: "Unable to submit this request." }, 422);
  const { data, errors } = validateInquiry(raw);
  if (Object.keys(errors).length)
    return json(
      { error: "Check the required fields and try again.", fields: errors },
      422,
    );
  if (!env.BREVO_API_KEY || !env.BREVO_SENDER_EMAIL || !env.OWNER_EMAIL)
    return json({ error: "This form is currently unavailable." }, 503);
  const details = JSON.stringify(data);
  const save = await env.DB.prepare(
    "INSERT INTO inquiries(id,created_at,details) VALUES (?,unixepoch(),?) ON CONFLICT(id) DO NOTHING",
  )
    .bind(id, details)
    .run();
  if (!save.meta.changes) {
    const old = await env.DB.prepare("SELECT details FROM inquiries WHERE id=?")
      .bind(id)
      .first<string>("details");
    if (old !== details)
      return json({ error: "Unable to submit this request." }, 409);
  }
  ctx.waitUntil(notify(env, id));
  return json({ ok: true }, save.meta.changes ? 201 : 200);
}
export default {
  async fetch(req, env, ctx) {
    const path = new URL(req.url).pathname;
    if (path === "/admin" || path === "/admin/")
      return req.method === "GET"
        ? admin(req, env)
        : new Response(null, { status: 405 });
    if (path === "/api/contact") return accept(req, env, ctx);
    return new Response(null, { status: 404 });
  },
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(retryNotifications(env));
  },
} satisfies ExportedHandler<Env>;
