import { PageMotion } from "@/components/PageMotion";
import Link from "next/link";
import { site } from "@/config/site";
import { Wordmark, Label } from "@/components/UI";
export const metadata = {
  title: "Privacy Policy | Shahid Mahmud",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy Policy | Shahid Mahmud" },
};
export default function Privacy() {
  return (
    <main className="shell privacy">
      <PageMotion />
      <Wordmark home="/" />
      <Label>Privacy</Label>
      <h1>Privacy Policy</h1>
      <h2>Getting in touch</h2>
      <p>
        If you email or message Shahid, your details are used to respond to your
        inquiry. WhatsApp processes messages under its own privacy policy.
      </p>
      <h2>Contact and newsletter forms</h2>
      <p>
        When enabled, the contact form sends your name, email, business name,
        optional website, selected service and message through Brevo to Shahid.
        Newsletter subscriptions send your email to Brevo with your consent. You
        can unsubscribe through the link in each newsletter.
      </p>
      <h2>Site operation and measurement</h2>
      <p>
        The hosting provider may process request details, including IP
        addresses, to deliver and protect this site. The forms limit repeated
        requests. When optional tracking is configured, the site asks before
        loading analytics or advertising tags. Your choice is stored in this
        browser and you can change it using Privacy choices.
      </p>
      <h2>Your information</h2>
      <p>
        To request access, correction or deletion, contact{" "}
        <a href={site.links.email}>{site.email}</a>.
      </p>
      <Link className="work-link" href="/">
        Return to homepage
      </Link>
    </main>
  );
}
