import { Text, LocalNumber, LanguageSwitch } from "@/components/Language";
import Link from "next/link";
import { Mail, MessageCircle, MapPin, ArrowUp } from "lucide-react";
import { nav, navHref, site } from "@/config/site";
import { enabled } from "@/lib/forms";
import { Label, Meeting, Socials, Wordmark } from "./UI";
import { InquiryForm } from "./InquiryForm";
import { Form } from "./Forms";
export function Newsletter() {
  return (
    site.features.newsletter && (
      <section className="newsletter-section">
        <div className="shell block split">
          <div>
            <Label>
              <Text>Stay connected</Text>
            </Label>
            <h2>
              <Text>Marketing Insights in Your Inbox</Text>
            </h2>
            <p>
              <Text>
                Get practical insights on performance marketing, media buying,
                marketing strategy, and business growth delivered directly to
                your inbox.
              </Text>
            </p>
          </div>
          <Form enabled={enabled("newsletter")} />
        </div>
      </section>
    )
  );
}
export function Contact() {
  return (
    <section id="contact" className="shell block split">
      <div>
        <Label>
          <Text>Let&apos;s connect</Text>
        </Label>
        <h2>
          <Text>Let&apos;s Talk About Your Business</Text>
          <span>.</span>
        </h2>
        <p>
          <Text>
            Whether you&apos;re facing marketing challenges, looking for
            strategic direction, or exploring new growth opportunities, I&apos;d
            be happy to understand your business and discuss how I may be able
            to help.
          </Text>
        </p>
        <p className="paid">
          <Text>One-to-one consultations are paid.</Text>
        </p>
        {site.links.booking && <Meeting />}
        <address>
          <a
            href={site.links.whatsapp}
            data-event="whatsapp_click"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle /> <Text>WhatsApp</Text> · {site.whatsapp}
          </a>
          <a href={site.links.email} data-event="email_click">
            <Mail />
            {site.email}
          </a>
          <span>
            <MapPin />
            <Text>{site.address}</Text>
          </span>
        </address>
        <Socials />
      </div>
      <InquiryForm />
    </section>
  );
}
export function Footer({ fromServices = false }: { fromServices?: boolean }) {
  return (
    <footer>
      <div className="shell">
        <div className="footer-top">
          <div>
            <Wordmark home={navHref("home", fromServices)} />
            <p>
              <Text>{site.role}</Text>
            </p>
            <p>
              <Text>
                Helping businesses approach marketing through strategy,
                research, data, and a deeper understanding of their customers.
              </Text>
            </p>
          </div>
          <div>
            <nav aria-labelledby="footer-navigation">
              <span id="footer-navigation" className="sr-only">
                <Text>Footer</Text>
              </span>
              {nav.map(([n, id]) => (
                <Link key={id} href={navHref(id, fromServices)}>
                  <Text>{n}</Text>
                </Link>
              ))}
            </nav>
            <a href={site.links.email} data-event="email_click">
              {site.email}
            </a>
            <a
              href={site.links.whatsapp}
              data-event="whatsapp_click"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Text>WhatsApp</Text> · {site.whatsapp}
            </a>
            <Socials />
          </div>
        </div>
        <div className="footer-bottom">
          <LanguageSwitch />
          <Link href="/admin">
            <Text>Admin login</Text>
          </Link>
          <span>
            © <LocalNumber value={new Date().getUTCFullYear()} />{" "}
            <Text>Shahid Mahmud. All rights reserved.</Text>
          </span>
          <Link href="/privacy">
            <Text>Privacy Policy</Text>
          </Link>
          <a
            className="back-top"
            href={fromServices ? "#services-top" : "#home"}
          >
            <Text>Back to top</Text> <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
