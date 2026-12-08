# Shahid Mahmud

An English personal branding site for a Dhaka-based performance marketer and content creator. The Next.js App Router serves a static homepage and privacy page, plus two Node.js POST endpoints. Fonts and artwork are hosted locally.

## Run locally

Use Node.js 24 LTS and npm. From this directory:

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js. To test the production build:

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

The browser tests expect the default, unconfigured environment. Build first. Install Chromium with `npx playwright install chromium`, then run `npm test`. For a system Chromium, use `CHROMIUM_PATH=/usr/bin/chromium npm test`. Playwright starts the production build on port 3137 during testing.

## Editing

| Location                         | Content                                                                                                                    |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `config/site.ts`                 | Identity, hero text, contact information, portraits, external profile and booking links, section flags, analytics settings |
| `data/profile.ts`                | Statistics, biography, journey, expertise, services, markets, industries and working process                               |
| `data/publishing.ts`             | Approved case studies, ventures, categories and published content                                                          |
| `components/`                    | Layout, page sections, forms, accessible screenshot dialog and consent controls                                            |
| `lib/forms.ts`                   | Server-only validation, rate limiting and Brevo adapters                                                                   |
| `lib/events.ts`                  | Consent and analytics event names                                                                                          |
| `app/globals.css`                | Layout, typography, colors, responsive styles and motion                                                                   |
| `app/privacy/page.tsx`           | Privacy policy draft for owner review                                                                                      |
| `app/layout.tsx`, `app/page.tsx` | SEO, canonical, social cards and structured data                                                                           |
| `tests/site.spec.ts`             | Browser, responsive layout, accessibility and API checks                                                                   |

**Photography.** Hero and About use Shahid’s supplied portrait at `public/images/shahid-mahmud.webp`. The hero displays the full square image. About uses a closer crop. Set `aboutPortrait` in `config/site.ts` to use a separate photograph.

**Work and insights.** With no approved case studies, Work and Explore My Work point to the market and industry experience section. Adding an approved study moves both links to the case study section. Use only its confirmed fields. Remove identifiers and payment information before adding any image under `public/case-studies/`. Give screenshots their original dimensions and a descriptive alt text. Provide a local thumbnail and a real external URL for published content. Empty categories show descriptions only.

**Links and features.** Add actual social, Outrise Digital and booking destinations in the site configuration. Booking currently leads to the contact section. Extra ventures and categories are opt-in. Free resources and testimonials are reserved flags with no public renderer.

## Form and newsletter setup

The contact form uses a Cloudflare Worker, D1 and a Cloudflare Access owner inbox. The Worker stores an inquiry before sending the owner a Brevo notification. See [Cloudflare setup](backend/README.md) for provisioning and verification. Set the public Worker origin in `NEXT_PUBLIC_INQUIRY_BACKEND` when building the website. The portfolio’s `/admin` link opens the protected inbox. Without a Worker origin, the form validates the same fields and prepares a draft addressed to the owner. The visitor sends it through their own email app. These emails do not create D1 submissions.

The newsletter continues to use the Next.js newsletter endpoint. Configure its server-side `BREVO_API_KEY` and numeric `BREVO_LIST_ID` before building a Node deployment. Each newsletter should include an unsubscribe link. On a static-only deployment this separate endpoint needs a server to accept subscriptions.

## Measurement

Set the desired public IDs in the environment file. Search Console reads `GOOGLE_SITE_VERIFICATION`. A valid GA4, GTM or Meta Pixel ID enables opt-in controls. Users can decline or reopen Privacy choices. Tags load only after opt-in. GTM takes precedence over direct GA4. If GTM manages a Meta tag, leave the direct pixel ID blank. Configure GTM to respect the recorded opt-in and avoid automatic form tracking or tags that collect visitor-entered data. Use Brevo for newsletter delivery and suppression management.

The events are `book_meeting`, `whatsapp_click`, `email_click`, `contact_submit`, `newsletter_subscribe`, `case_study_view`, `social_click` and `outbound_content`. Meeting clicks measure CTA use, not completed bookings. Successful contact and newsletter responses generate the corresponding submission events. Verify events in the destination's debug tool after configuring IDs.

## Deployment

1. Put this project in a Git repository accessible to your host, or deploy the project directory using the Vercel CLI. Use the **Next.js** preset, Node.js 24, `npm ci` and `npm run build`. Use a Node.js or compatible serverless runtime for the API routes.
2. Add environment settings for approved integrations and deploy a preview. Verify the contact destination, email delivery, newsletter sign-up and unsubscribe before enabling them publicly.
3. Add **shahidmahmud.com** in the project's Domains settings. At your DNS provider, add the exact apex A/ALIAS or nameserver records shown by the host. If using www, add the host-provided CNAME and a permanent redirect to the apex. Preserve unrelated mail and verification records.
4. Wait for DNS validation and automatic TLS issuance. Verify HTTPS, the canonical homepage and privacy page, social preview, robots.txt and sitemap.xml. Submit the sitemap in Search Console.

## Owner review before launch

- Confirm the supplied figures, especially USD for $100K ad spend and BDT for ৳4 Crore+ revenue.
- Provide approved project details and redacted screenshots, optional venture link, social URLs, published content and booking URL.
- Review the privacy draft against actual hosting, consent, retention, providers and applicable requirements. Verify Brevo configuration, mailing consent and unsubscribe.
- Activate optional integrations only after supplying settings and testing live services. Domain registration, DNS, production deployment and external delivery are separate from the local build.
