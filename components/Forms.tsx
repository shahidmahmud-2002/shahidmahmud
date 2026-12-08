"use client";
import { Text, useLanguage } from "@/components/Language";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/profile";
import { track } from "@/lib/events";
export function Form({
  kind,
  enabled,
}: {
  kind: "contact" | "newsletter";
  enabled: boolean;
}) {
  const { t } = useLanguage();
  const newsletter = kind === "newsletter",
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !enabled) return;
    const form = e.currentTarget,
      data = new FormData(form);
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/" + kind, {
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
      setMessage(
        newsletter ? "You’re subscribed." : "Your message has been sent.",
      );
      track(newsletter ? "newsletter_subscribe" : "contact_submit");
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
      className={newsletter ? "newsletter-form" : "contact-form"}
      aria-label={t(newsletter ? "Newsletter subscription" : "Contact form")}
    >
      <div className="trap" aria-hidden="true">
        <label>
          <Text>Leave this blank</Text>
          <input name="companyFax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {!newsletter && (
        <label>
          <Text>Full Name</Text>
          <input required name="name" autoComplete="name" maxLength={100} />
        </label>
      )}
      <label>
        {t(newsletter ? "Your email address" : "Email Address")}
        <input
          type="email"
          autoComplete="email"
          name="email"
          required
          maxLength={254}
          placeholder={newsletter ? "you@example.com" : undefined}
        />
      </label>
      {!newsletter && (
        <>
          <label>
            <Text>Business Name</Text>
            <input
              required
              name="business"
              autoComplete="organization"
              maxLength={180}
            />
          </label>
          <label>
            <Text>Website or Facebook Page URL</Text>{" "}
            <em>
              <Text>(optional)</Text>
            </em>
            <input
              name="website"
              type="url"
              maxLength={2048}
              placeholder="https://"
            />
          </label>
          <label className="wide">
            <Text>Service of Interest</Text>
            <select name="service" defaultValue="" required>
              <option value="" disabled>
                <Text>Select a service</Text>
              </option>
              {[...services.map((s) => s.title), "Other"].map((s) => (
                <option key={s} value={s}>
                  {t(s)}
                </option>
              ))}
            </select>
          </label>
          <label className="wide">
            <Text>Tell Me About Your Business Challenge</Text>
            <textarea required name="challenge" rows={4} maxLength={3000} />
          </label>
        </>
      )}
      {newsletter && (
        <label className="check">
          <input type="checkbox" required name="consent" />
          <Text>I agree to receive marketing insights by email.</Text>
        </label>
      )}
      <button className="btn" disabled={!enabled || busy} type="submit">
        {t(busy ? "Sending…" : newsletter ? "Subscribe" : "Send Message")}
        <ArrowUpRight size={16} />
      </button>
      <div className="wide form-status" aria-live="polite">
        {t(
          message ||
            (!enabled
              ? newsletter
                ? "Subscriptions are currently closed."
                : "Please use WhatsApp or email while the form is offline."
              : ""),
        )}
      </div>
      {newsletter && (
        <p className="fine">
          <Text>
            Your email will only be used to send you updates you have subscribed
            to. You can unsubscribe at any time.
          </Text>
        </p>
      )}
    </form>
  );
}
