# Inquiry backend on Cloudflare

The public Worker accepts inquiries at `POST /api/contact`. D1 keeps the submitted fields, consent, time received and notification state. The owner reads submissions at `/admin` on the Worker, behind Cloudflare Access. The footer of the portfolio links to the sign-in page. Notifications go to `dm.shahidmahmud@gmail.com` with the visitor’s email as Reply-To.

## Connect the owner’s accounts

1. From this directory run `npm ci`, then `npx wrangler login` with the owner's Cloudflare account. Run `npx wrangler d1 create shahidmahmud-inquiries`. Add the returned `database_id` to the existing DB binding in `wrangler.jsonc`. Apply the schema with `npx wrangler d1 migrations apply DB --remote`.
2. Deploy the Worker with `npm run deploy` and note its HTTPS origin. In Cloudflare Zero Trust, turn on email one-time PIN as a login method. Create a self-hosted Access application for the Worker's hostname at path `/admin*`. Set an Allow policy for the owner's exact email. Leave the public form endpoint and its OPTIONS requests accessible. Use a Worker custom domain if your configuration requires it for path-based Access. The Worker independently verifies the Access token signature, expiry, issuer, audience and owner email before reading D1, including on alternate hostnames.
3. Add `ACCESS_TEAM_DOMAIN` (e.g. `https://YOUR-TEAM.cloudflareaccess.com`, without a trailing slash) and `ACCESS_AUD` (the Access application's audience) to `vars` in the Wrangler configuration. Set `BREVO_SENDER_EMAIL` there to your Brevo-verified sender. Run `npx wrangler secret put BREVO_API_KEY` and enter the transactional mail API key privately. Confirm `OWNER_EMAIL` and the comma-separated public website origins in `SITE_ORIGINS`, then deploy again.
4. Set `NEXT_PUBLIC_INQUIRY_BACKEND` to the Worker origin before building the public website, and republish it. Open the portfolio's Admin login page and sign in with the owner's email. Submit a test inquiry from the website, confirm it appears in the owner inbox, then check receipt and Reply-To in the real mailbox.

## Delivery and local tests

A unique submission ID prevents a repeat send of the same form from creating a second inquiry. A submission succeeds once D1 stores it, including when mail settings are missing. Saved notifications stay queued until a sender is configured. A scheduled Worker picks up pending notifications every five minutes, with backoff after failures. A Brevo acceptance timestamp means Brevo accepted the message for sending. Actual delivery and bounces are visible in the Brevo transactional logs.

Run `npm run typecheck` and `npm test` here. The test runs the bundled Worker and a D1 migration in local Miniflare, uses locally signed Access tokens, and intercepts the email transport. It covers persistence, retries, duplicates and restricted inbox access without real credentials or sending mail. For interactive local development use `npx wrangler d1 migrations apply DB --local` and `npm run dev`. Store local-only settings in the ignored `.dev.vars` file.
