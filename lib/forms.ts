import "server-only";
import { isIP } from "node:net";
import { backendUrl } from "@/config/inquiries";
import { validateInquiry } from "@/lib/inquiry";
import { site } from "@/config/site";

type Kind = "contact" | "newsletter";
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const validEmail = (s: string) => s.length <= 254 && emailPattern.test(s);
export function enabled(kind: Kind) {
  if (kind === "contact") return !!backendUrl;
  return (
    !!process.env.BREVO_API_KEY &&
    /^[1-9]\d*$/.test(process.env.BREVO_LIST_ID || "")
  );
}
const hits = new Map<string, { count: number; end: number }>();
function allowed(req: Request, kind: Kind) {
  const ip =
    process.env.VERCEL === "1"
      ? req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
      : undefined;
  const key = kind + ":" + (ip && isIP(ip) ? ip : "shared"),
    now = Date.now();
  for (const [k, v] of hits) if (v.end <= now) hits.delete(k);
  const bucket = hits.get(key);
  if (bucket) {
    return ++bucket.count <= 5;
  }
  if (hits.size >= 10000) return false;
  hits.set(key, { count: 1, end: now + 600000 });
  return true;
}
function fail(error: string, status: number) {
  return Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
async function read(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) throw Error();
  const chunks: Uint8Array[] = [];
  let n = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    n += value.length;
    if (n > 49152) {
      await reader.cancel();
      throw Error();
    }
    chunks.push(value);
  }
  const json = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!json || typeof json !== "object" || Array.isArray(json)) throw Error();
  return json as Record<string, unknown>;
}
export async function submit(kind: Kind, req: Request) {
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin && origin !== site.domain)
    return fail("Invalid request origin.", 403);
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail("JSON is required.", 415);
  let data;
  try {
    data = await read(req);
  } catch {
    return fail("Invalid request body.", 400);
  }
  const field = (name: string) =>
    typeof data[name] === "string" ? (data[name] as string).trim() : "";
  if (field("companyFax")) return fail("Unable to submit this request.", 422);
  const email = field("email");
  if (!validEmail(email)) return fail("Enter a valid email address.", 422);
  let path: string, payload: object;
  if (kind === "newsletter") {
    if (!site.features.newsletter || data.consent !== true)
      return fail("Consent is required to subscribe.", 422);
    path = "contacts";
    payload = {
      email,
      listIds: [Number(process.env.BREVO_LIST_ID)],
      updateEnabled: true,
    };
  } else {
    const { errors } = validateInquiry(data);
    if (Object.keys(errors).length)
      return fail("Check the required fields and try again.", 422);
    if (!backendUrl) return fail("This form is currently unavailable.", 503);
    return Response.redirect(backendUrl + "/api/contact", 307);
  }
  if (!enabled(kind)) return fail("This form is currently unavailable.", 503);
  if (!allowed(req, kind))
    return fail("Too many attempts. Please try again in ten minutes.", 429);
  try {
    const upstream = await fetch("https://api.brevo.com/v3/" + path, {
      method: "POST",
      cache: "no-store",
      headers: {
        "api-key": process.env.BREVO_API_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
    if (!upstream.ok)
      return fail(
        "The provider could not process the request. Please try again later.",
        502,
      );
    return Response.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return fail("The provider is unavailable. Please try again later.", 502);
  }
}
