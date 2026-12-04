"use client";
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
      aria-label={newsletter ? "Newsletter subscription" : "Contact form"}
    >
      <div className="trap" aria-hidden="true">
        <label>
          Leave this blank
          <input name="companyFax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {!newsletter && (
        <label>
          Full Name
          <input required name="name" autoComplete="name" maxLength={100} />
        </label>
      )}
      <label>
        {newsletter ? "Your email address" : "Email Address"}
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
            Business Name
            <input
              required
              name="business"
              autoComplete="organization"
              maxLength={180}
            />
          </label>
          <label>
            Website or Facebook Page URL <em>(optional)</em>
            <input
              name="website"
              type="url"
              maxLength={2048}
              placeholder="https://"
            />
          </label>
          <label className="wide">
            Service of Interest
            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Select a service
              </option>
              {[...services.map((s) => s.title), "Other"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            Tell Me About Your Business Challenge
            <textarea required name="challenge" rows={4} maxLength={3000} />
          </label>
        </>
      )}
      {newsletter && (
        <label className="check">
          <input type="checkbox" required name="consent" />I agree to receive
          marketing insights by email.
        </label>
      )}
      <button className="btn" disabled={!enabled || busy} type="submit">
        {busy ? "Sending…" : newsletter ? "Subscribe" : "Send Message"}
        <ArrowUpRight size={16} />
      </button>
      <div className="wide form-status" aria-live="polite">
        {message ||
          (!enabled
            ? newsletter
              ? "Subscriptions are currently closed."
              : "Please use WhatsApp or email while the form is offline."
            : "")}
      </div>
      {newsletter && (
        <p className="fine">
          Your email will only be used to send you updates you have subscribed
          to. You can unsubscribe at any time.
        </p>
      )}
    </form>
  );
}
