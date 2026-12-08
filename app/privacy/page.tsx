import { Text, LanguageSwitch } from "@/components/Language";
import { PageMotion } from "@/components/PageMotion";
import Link from "next/link";
import { backendUrl } from "@/config/inquiries";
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
      <div className="privacy-bar">
        <Wordmark home="/" />
        <LanguageSwitch />
      </div>
      <Label>
        <Text>Privacy</Text>
      </Label>
      <h1>
        <Text>Privacy Policy</Text>
      </h1>
      <h2>
        <Text>Getting in touch</Text>
      </h2>
      <p>
        <Text>
          If you email or message Shahid, your details are used to respond to
          your inquiry. WhatsApp processes messages under its own privacy
          policy.
        </Text>
      </p>
      <h2>
        <Text>Contact and newsletter forms</Text>
      </h2>
      <p>
        <Text>
          {backendUrl
            ? "When you submit an inquiry, your contact and business details, selected services, budget, messages and consent are stored in a private Cloudflare database. Shahid can review them in his inbox. Brevo emails him the details so he can reply."
            : "This form prepares an email draft on your device. Your email provider handles delivery when you send it to Shahid."}
        </Text>{" "}
        <Text>
          Newsletter subscriptions are separate and require your consent. You
          can unsubscribe through the link in each newsletter.
        </Text>
      </p>
      <h2>
        <Text>Site operation and measurement</Text>
      </h2>
      <p>
        <Text>
          The hosting provider may process request details, including IP
          addresses, to deliver and protect this site. The forms limit repeated
          requests. When optional tracking is configured, the site asks before
          loading analytics or advertising tags. Your choice is stored in this
          browser and you can change it using Privacy choices.
        </Text>
      </p>
      <p>
        <Text>Your language preference is saved in this browser.</Text>
      </p>
      <h2>
        <Text>Your information</Text>
      </h2>
      <p>
        <Text>To request access, correction or deletion, contact</Text>{" "}
        <a href={site.links.email}>{site.email}</a>.
      </p>
      <Link className="work-link" href="/">
        <Text>Return to homepage</Text>
      </Link>
    </main>
  );
}
