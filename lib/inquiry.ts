export const industries = [
  "E-commerce & Retail",
  "Fashion",
  "Food & Beverage",
  "Real Estate",
  "Professional Services",
  "Education",
  "Technology",
  "Other",
];
export const budgets = [
  "Under ৳25,000",
  "৳25,000–৳49,999",
  "৳50,000–৳99,999",
  "৳100,000 or more",
  "Not decided yet",
];
export const interests = [
  "Meta Ads",
  "Google Ads",
  "TikTok Ads",
  "Performance Marketing",
  "Marketing Consultancy",
  "Business & Marketing Audit",
  "One-to-One Consultation",
];
export const labels = {
  name: "Full Name",
  business: "Business Name",
  phone: "Phone number",
  email: "Email Address",
  website: "Website URL",
  facebook: "Facebook page URL",
  industry: "Business industry",
  budget: "Monthly advertising budget",
  services: "Interested services",
  challenge: "Primary business challenge",
  message: "Additional message",
  consent: "Consent",
} as const;
export type Inquiry = Record<
  Exclude<keyof typeof labels, "services" | "consent">,
  string
> & { services: string[]; consent: boolean };
export type FieldErrors = Partial<Record<keyof Inquiry, string>>;
export function validateInquiry(raw: Record<string, unknown>) {
  const field = (k: string) =>
    typeof raw[k] === "string" ? raw[k].trim() : "";
  const data: Inquiry = {
    name: field("name"),
    business: field("business"),
    phone: field("phone").replace(/[০-৯]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x09e6),
    ),
    email: field("email"),
    website: field("website"),
    facebook: field("facebook"),
    industry: field("industry"),
    budget: field("budget"),
    services: Array.isArray(raw.services)
      ? [
          ...new Set(
            raw.services.filter((s): s is string => typeof s === "string"),
          ),
        ]
      : [],
    challenge: field("challenge"),
    message: field("message"),
    consent: raw.consent === true,
  };
  const errors: FieldErrors = {};
  if (!data.name || data.name.length > 100)
    errors.name = "Enter your full name.";
  if (!data.business || data.business.length > 180)
    errors.business = "Enter your business name.";
  if (
    !/^[+\d\s().-]{7,32}$/.test(data.phone) ||
    !/^\d{7,15}$/.test(data.phone.replace(/\D/g, ""))
  )
    errors.phone = "Enter a valid phone number.";
  if (
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email) ||
    data.email.length > 254
  )
    errors.email = "Enter a valid email address.";
  for (const key of ["website", "facebook"] as const) {
    if (!data[key]) continue;
    try {
      const u = new URL(data[key]);
      if (!["https:", "http:"].includes(u.protocol) || data[key].length > 2048)
        throw Error();
    } catch {
      errors[key] = "Enter a full HTTP or HTTPS website address.";
    }
  }
  if (!industries.includes(data.industry))
    errors.industry = "Select your industry.";
  if (!budgets.includes(data.budget))
    errors.budget = "Select your monthly ad budget.";
  if (
    !data.services.length ||
    data.services.some((s) => !interests.includes(s))
  )
    errors.services = "Select at least one service.";
  if (!data.challenge || data.challenge.length > 3000)
    errors.challenge =
      "Describe your main business challenge (up to 3,000 characters).";
  if (data.message.length > 3000)
    errors.message = "Keep your message under 3,001 characters.";
  if (!data.consent)
    errors.consent = "Confirm that we may contact you about this inquiry.";
  return { data, errors };
}
