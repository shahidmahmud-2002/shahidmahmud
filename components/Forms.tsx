"use client";
import { Text, useLanguage } from "@/components/Language";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { track } from "@/lib/events";
export function Form({ enabled }: { enabled: boolean }) {
  const { t } = useLanguage();
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !enabled) return;
    const form = e.currentTarget,
      data = new FormData(form);
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          consent: data.has("consent"),
        }),
      });
      const result = await res.json();
      if (!res.ok || result.ok !== true)
        throw Error(result.error || "Please try again later.");
      form.reset();
      setMessage("You’re subscribed.");
      track("newsletter_subscribe");
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Unable to connect. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      onSubmit={send}
      className="newsletter-form"
      aria-label={t("Newsletter subscription")}
    >
      <div className="trap" aria-hidden="true">
        <label>
          <Text>Leave this blank</Text>
          <input name="companyFax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        {t("Your email address")}
        <input
          type="email"
          autoComplete="email"
          name="email"
          required
          maxLength={254}
          placeholder="you@example.com"
        />
      </label>
      <label className="check">
        <input type="checkbox" required name="consent" />
        <Text>I agree to receive marketing insights by email.</Text>
      </label>
      <button className="btn" disabled={!enabled || busy} type="submit">
        {t(busy ? "Sending…" : "Subscribe")}
        <ArrowUpRight size={16} />
      </button>
      <div className="wide form-status" aria-live="polite">
        {t(message || (!enabled ? "Subscriptions are currently closed." : ""))}
      </div>

      <p className="fine">
        <Text>
          Your email will only be used to send you updates you have subscribed
          to. You can unsubscribe at any time.
        </Text>
      </p>
    </form>
  );
}
