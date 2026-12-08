"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";
import { site } from "@/config/site";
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
  const feedback = (field: keyof typeof labels) =>
    errors[field] && (
      <span className="field-error" id={"error-" + field}>
        {t(errors[field]!)}
      </span>
    );
  function send(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const values = new FormData(form);
    const { data, errors } = validateInquiry({
      ...Object.fromEntries(values),
      services: values.getAll("services[]"),
      consent: values.has("consent"),
    });
    setErrors(errors);
    const first = Object.keys(errors)[0];
    if (first) {
      event.preventDefault();
      const name = first === "services" ? "services[]" : first;
      form.querySelector<HTMLElement>('[name="' + name + '"]')?.focus();
      return;
    }
    // Send multi-select choices as a single readable email field.
    form.addEventListener(
      "formdata",
      (submission) => {
        const payload = (submission as FormDataEvent).formData;
        payload.delete("services[]");
        payload.set("services", data.services.join(", "));
        payload.set("phone", data.phone);
      },
      { once: true },
    );
    track("contact_submit");
  }
  return (
    <form
      action={"https://formsubmit.co/" + site.email}
      method="post"
      className="contact-form inquiry-form"
      onSubmit={send}
      aria-label={t("Contact form")}
    >
      <div className="wide inquiry-heading">
        <h3>{t("Tell us about your business")}</h3>
        <p>{t("Fields marked with * are required.")}</p>
      </div>
      <input type="hidden" name="_subject" value="Business inquiry" />
      <input type="hidden" name="_template" value="table" />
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
                  key === "phone" ? "tel" : key === "email" ? "email" : "text"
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
              <input type="checkbox" name="services[]" value={s} />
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
            value="Yes"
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
        <button className="btn" type="submit">
          {t("Send Inquiry")}
        </button>
      </div>
      <small className="wide inquiry-note">
        <LockKeyhole size={14} aria-hidden="true" />
        {t("Your details are used to respond to your request.")}
      </small>
    </form>
  );
}
