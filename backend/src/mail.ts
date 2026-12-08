import { labels, type Inquiry } from "../../lib/inquiry";
import type { Entry, Env } from "./types";

function mailConfigured(env: Env) {
  return Boolean(
    env.BREVO_API_KEY && env.BREVO_SENDER_EMAIL && env.OWNER_EMAIL,
  );
}

// Claim before sending so a scheduled retry and the original request cannot both send.
export async function notify(env: Env, id: string) {
  if (!mailConfigured(env)) return;
  const now = Math.floor(Date.now() / 1000);
  const row = await env.DB.prepare(
    "UPDATE inquiries SET attempts=attempts+1, retry_at=? WHERE id=? AND notified_at IS NULL AND retry_at<=? RETURNING *",
  )
    .bind(now + 120, id, now)
    .first<Entry>();
  if (!row) return;
  let accepted = false;
  try {
    const data: Inquiry = JSON.parse(row.details);
    const lines = Object.entries(labels).map(([key, label]) => {
      const value = data[key as keyof Inquiry];
      return (
        label +
        ": " +
        (Array.isArray(value)
          ? value.join(", ")
          : value === true
            ? "Yes"
            : value || "—")
      );
    });
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        "Content-Type": "application/json",
        "api-key": env.BREVO_API_KEY!,
      },
      body: JSON.stringify({
        sender: { email: env.BREVO_SENDER_EMAIL },
        to: [{ email: env.OWNER_EMAIL }],
        replyTo: { email: data.email },
        subject: "New portfolio inquiry · " + data.services.join(", "),
        textContent: lines.join("\n\n"),
        headers: { idempotencyKey: id },
      }),
    });
    accepted = response.ok;
    if (response.status === 400) {
      const result = await response.json<{ code?: string; message?: string }>();
      accepted =
        result.code === "duplicate_parameter" &&
        /idempotency/i.test(result.message || "");
    }
  } catch {
    /* Keep the saved inquiry queued for the next scheduled attempt. */
  }
  if (accepted)
    await env.DB.prepare("UPDATE inquiries SET notified_at=? WHERE id=?")
      .bind(now, id)
      .run();
  else
    await env.DB.prepare(
      "UPDATE inquiries SET retry_at=? WHERE id=? AND attempts=?",
    )
      .bind(
        now + Math.min(86400, 60 * 2 ** Math.min(row.attempts, 10)),
        id,
        row.attempts,
      )
      .run();
}
export async function retryNotifications(env: Env) {
  if (!mailConfigured(env)) return;
  const { results } = await env.DB.prepare(
    "SELECT id FROM inquiries WHERE notified_at IS NULL AND retry_at<=unixepoch() ORDER BY retry_at LIMIT 10",
  ).all<{ id: string }>();
  for (const row of results) await notify(env, row.id);
}
