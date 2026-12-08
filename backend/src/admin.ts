import { createRemoteJWKSet, jwtVerify } from "jose";
import { labels, type Inquiry } from "../../lib/inquiry";
import type { Env, Entry } from "./types";

const keySets = new Map<string, ReturnType<typeof createRemoteJWKSet>>();
const headers = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
};
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
const time = (s: number) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  }).format(s * 1000);

export async function admin(request: Request, env: Env) {
  const team = env.ACCESS_TEAM_DOMAIN,
    audience = env.ACCESS_AUD;
  if (
    !team ||
    !audience ||
    !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(team)
  )
    return new Response("Admin access has not been configured.", {
      status: 503,
      headers,
    });
  try {
    let jwks = keySets.get(team);
    if (!jwks) {
      jwks = createRemoteJWKSet(new URL("/cdn-cgi/access/certs", team));
      keySets.set(team, jwks);
    }
    const { payload } = await jwtVerify(
      request.headers.get("Cf-Access-Jwt-Assertion") || "",
      jwks,
      {
        issuer: team,
        audience,
        algorithms: ["RS256"],
        requiredClaims: ["exp", "sub", "email"],
      },
    );
    if (
      typeof payload.email !== "string" ||
      payload.email.toLowerCase() !== env.OWNER_EMAIL.toLowerCase()
    )
      throw Error();
  } catch {
    return new Response("Sign in with the owner's Cloudflare Access account.", {
      status: 403,
      headers,
    });
  }
  const count =
    (await env.DB.prepare(
      "SELECT count(*) AS total FROM inquiries",
    ).first<number>("total")) || 0;
  const pages = Math.max(1, Math.ceil(count / 25));
  const page = Math.min(
    pages,
    Math.max(
      1,
      parseInt(new URL(request.url).searchParams.get("page") || "1", 10) || 1,
    ),
  );
  const { results } = await env.DB.prepare(
    "SELECT * FROM inquiries ORDER BY created_at DESC,id DESC LIMIT 25 OFFSET ?",
  )
    .bind((page - 1) * 25)
    .all<Entry>();
  const cards = results
    .map((row) => {
      const data: Inquiry = JSON.parse(row.details);
      const fields = Object.entries(labels)
        .map(([k, label]) => {
          const v = data[k as keyof Inquiry];
          return (
            "<dt>" +
            label +
            "</dt><dd>" +
            escape(
              Array.isArray(v)
                ? v.join(", ")
                : v === true
                  ? "Yes"
                  : String(v || "—"),
            ) +
            "</dd>"
          );
        })
        .join("");
      return (
        "<details><summary><strong>" +
        escape(data.business) +
        "</strong> · " +
        escape(data.name) +
        "<small>" +
        time(row.created_at) +
        " (Dhaka) · Email " +
        (row.notified_at ? "accepted by Brevo" : "queued") +
        "</small></summary><dl>" +
        fields +
        "</dl></details>"
      );
    })
    .join("");
  const html =
    '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Inquiry inbox | Shahid Mahmud</title><style>*{box-sizing:border-box}body{margin:0;background:#f7eee6;color:#241b1c;font:16px/1.5 system-ui}main{max-width:820px;margin:auto;padding:40px 20px}header,nav{display:flex;align-items:center;justify-content:space-between;gap:16px}a{color:#8e1d32}details{background:#fffaf5;border:1px solid #d7c9bf;border-radius:12px;margin:12px 0;padding:16px;overflow-wrap:anywhere}summary{cursor:pointer}small{display:block;color:#635752}dt{font-weight:650}dd{margin:0 0 12px;white-space:pre-wrap}</style><main><header><h1>Inquiry inbox</h1><a href="/cdn-cgi/access/logout">Sign out</a></header><p>' +
    count +
    " submissions</p>" +
    (cards || "<p>No inquiries yet.</p>") +
    "<nav>" +
    (page > 1 ? '<a href="?page=' + (page - 1) + '">Newer</a>' : "") +
    "<span>Page " +
    page +
    " of " +
    pages +
    "</span>" +
    (page < pages ? '<a href="?page=' + (page + 1) + '">Older</a>' : "") +
    "</nav></main></html>";
  return new Response(html, {
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}
