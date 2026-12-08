"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";
import { site } from "@/config/site";
import { backendUrl } from "@/config/inquiries";
import {
  budgets,
  industries,
  interests,
  labels,
  validateInquiry,
  type FieldErrors,
} from "@/lib/inquiry";
import { track } from "@/lib/events";
import { useLanguage } from "./Language";

const fields = [
  "name",
  "business",
  "phone",
  "email",
  "website",
  "facebook",
  "industry",
  "budget",
] as const;
const requiredMark = (
  <span className="required-mark" aria-hidden="true">
    {" "}
    *
  </span>
);
export function InquiryForm() {
  const { t } = useLanguage();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState<{ body: string; href: string } | null>(
    null,
  );
  const attempt = useRef({ body: "", id: "" }),
    sending = useRef(false);
  const feedback = (field: keyof typeof labels) =>
    errors[field] && (
      <span className="field-error" id={"error-" + field}>
        {t(errors[field]!)}
      </span>
    );
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget,
      values = new FormData(form);
    const raw = {
      ...Object.fromEntries(values),
      services: values.getAll("services"),
      consent: values.has("consent"),
    };
    const checked = validateInquiry(raw);
    setErrors(checked.errors);
    setStatus("");
    const first = Object.keys(checked.errors)[0];
    if (first) {
      form.querySelector<HTMLElement>('[name="' + first + '"]')?.focus();
      return;
    }
    if (!backendUrl) {
      if (values.get("companyFax")) {
        setStatus("Unable to submit this request.");
        return;
      }
      const data = checked.data;
      const lines = (Object.keys(labels) as (keyof typeof labels)[]).map(
        (key) => {
          const field = data[key];
          if (!field) return "";
          let value: string;
          if (Array.isArray(field)) value = field.map(t).join(", ");
          else if (typeof field === "boolean") value = t("Yes");
          else
            value = key === "industry" || key === "budget" ? t(field) : field;
          return t(labels[key]) + ": " + value;
        },
      );
      const body = lines.filter(Boolean).join("\r\n");
      const href =
        site.links.email +
        "?subject=" +
        encodeURIComponent(t("Business inquiry"));
      const withBody = href + "&body=" + encodeURIComponent(body);
      // Some mail apps truncate long mailto URLs. Keep the full text available to copy.
      if (withBody.length > 1800) {
        setDraft({ body, href });
        setStatus(
          "Copy your inquiry below, then open your email app and paste it before sending.",
        );
      } else {
        window.open(withBody, "_blank", "noopener,noreferrer");
        setDraft({ body, href: withBody });
        setStatus(
          "Press Send in your email app. If it didn’t open, use the email link below or copy the draft.",
        );
      }
      return;
    }
    const body = JSON.stringify(checked.data);
    if (attempt.current.body !== body)
      attempt.current = { body, id: crypto.randomUUID() };
    sending.current = true;
    setBusy(true);
    try {
      const response = await fetch(backendUrl + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, requestId: attempt.current.id }),
        credentials: "omit",
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        if (result.fields) setErrors(result.fields);
        setStatus(result.error || "Please try again later.");
        return;
      }
      form.reset();
      attempt.current = { body: "", id: "" };
      setStatus("Your inquiry has been received.");
      track("contact_submit");
    } catch {
      setStatus("Unable to connect. Please try again.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  return (
    <form
      noValidate
      className="contact-form inquiry-form"
      onSubmit={send}
      onChange={() => {
        if (draft) {
          setDraft(null);
          setStatus("");
        }
      }}
      aria-label={t("Contact form")}
    >
      <div className="wide inquiry-heading">
        <h3>{t("Tell us about your business")}</h3>
        <p>{t("Fields marked with * are required.")}</p>
        {!backendUrl && (
          <p>
            {t(
              "Fill out the form to prepare an email to Shahid. You’ll send it from your email app.",
            )}
          </p>
        )}
      </div>
      <div className="trap" aria-hidden="true">
        <label>
          {t("Leave this blank")}
          <input name="companyFax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {fields.map((key) => {
        const props = {
          name: key,
          id: "inquiry-" + key,
          required: key !== "website" && key !== "facebook",
          "aria-invalid": !!errors[key],
          "aria-describedby": errors[key] ? "error-" + key : undefined,
        };
        return (
          <div key={key}>
            <label htmlFor={props.id}>
              {t(labels[key])}
              {props.required && requiredMark}
            </label>
            {key === "industry" || key === "budget" ? (
              <select {...props} defaultValue="">
                <option disabled value="">
                  {t("Select an option")}
                </option>
                {(key === "budget" ? budgets : industries).map((v) => (
                  <option key={v} value={v}>
                    {t(v)}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...props}
                type={
                  key === "phone"
                    ? "tel"
                    : key === "email"
                      ? "email"
                      : key === "website" || key === "facebook"
                        ? "url"
                        : "text"
                }
                maxLength={
                  {
                    name: 100,
                    business: 180,
                    phone: 32,
                    email: 254,
                    website: 2048,
                    facebook: 2048,
                  }[key]
                }
                autoComplete={
                  {
                    name: "name",
                    business: "organization",
                    phone: "tel",
                    email: "email",
                    website: "url",
                    facebook: "off",
                  }[key]
                }
              />
            )}
            {feedback(key)}
          </div>
        );
      })}
      <fieldset
        className="wide inquiry-services"
        aria-describedby={errors.services ? "error-services" : undefined}
      >
        <legend>
          {t(labels.services)}
          {requiredMark}
        </legend>
        <div>
          {interests.map((s) => (
            <label key={s}>
              <input type="checkbox" name="services" value={s} />
              {t(s)}
            </label>
          ))}
        </div>
        {feedback("services")}
      </fieldset>
      {(["challenge", "message"] as const).map((key) => (
        <div key={key} className="wide">
          <label htmlFor={"inquiry-" + key}>
            {t(labels[key])}
            {key === "challenge" && requiredMark}
          </label>
          <textarea
            name={key}
            id={"inquiry-" + key}
            rows={key === "challenge" ? 4 : 3}
            required={key === "challenge"}
            maxLength={3000}
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? "error-" + key : undefined}
          />
          {feedback(key)}
        </div>
      ))}
      <div className="wide">
        <label className="check">
          <input
            name="consent"
            type="checkbox"
            required
            aria-describedby={errors.consent ? "error-consent" : undefined}
          />
          <span>
            {t("I agree to be contacted about my request and have read the")}{" "}
            <Link href="/privacy" target="_blank" rel="noopener">
              {t("Privacy Policy")}
            </Link>
            .{requiredMark}
          </span>
        </label>
        {feedback("consent")}
      </div>
      <div className="wide">
        <button className="btn" disabled={busy} type="submit">
          {t(
            busy
              ? "Sending…"
              : backendUrl
                ? "Send Inquiry"
                : "Continue with email",
          )}
        </button>
      </div>
      <div className="wide form-status" aria-live="polite">
        {t(status)}
      </div>
      {draft && (
        <div className="wide">
          <label htmlFor="inquiry-draft">{t("Your email draft")}</label>
          <textarea
            id="inquiry-draft"
            rows={6}
            value={draft.body}
            readOnly
            onFocus={(event) => event.currentTarget.select()}
          />
          <button
            type="button"
            className="work-link"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft.body);
                setStatus("Inquiry copied. Paste it into an email to Shahid.");
              } catch {
                const textarea = document.getElementById(
                  "inquiry-draft",
                ) as HTMLTextAreaElement;
                textarea.focus();
                textarea.select();
                setStatus(
                  "Use your device’s Copy command to copy the selected inquiry.",
                );
              }
            }}
          >
            {t("Copy inquiry")}
          </button>{" "}
          <a
            className="work-link"
            href={draft.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Email")} {site.email}
          </a>
        </div>
      )}
      <small className="wide inquiry-note">
        <LockKeyhole size={14} aria-hidden="true" />
        {t("Your details are used to respond to your request.")}
      </small>
    </form>
  );
}
