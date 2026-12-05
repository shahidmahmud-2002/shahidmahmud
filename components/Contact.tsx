import Link from "next/link";
import { Mail, MessageCircle, MapPin, ArrowUp } from "lucide-react";
import { nav, navHref, site } from "@/config/site";
import { enabled } from "@/lib/forms";
import { Label, Meeting, Socials, Wordmark } from "./UI";
import { Form } from "./Forms";
export function Newsletter() {
  return (
    site.features.newsletter && (
      <section className="newsletter-section">
        <div className="shell block split">
          <div>
            <Label>Stay connected</Label>
            <h2>Marketing Insights in Your Inbox</h2>
            <p>
              Get practical insights on performance marketing, media buying,
              marketing strategy, and business growth delivered directly to your
              inbox.
            </p>
          </div>
          <Form kind="newsletter" enabled={enabled("newsletter")} />
        </div>
      </section>
    )
  );
}
export function Contact() {
  return (
    <section id="contact" className="shell block split">
      <div>
        <Label>Let&apos;s connect</Label>
        <h2>
          Let&apos;s Talk About Your Business<span>.</span>
        </h2>
        <p>
          Whether you&apos;re facing marketing challenges, looking for strategic
          direction, or exploring new growth opportunities, I&apos;d be happy to
          understand your business and discuss how I may be able to help.
        </p>
        <p className="paid">One-to-one consultations are paid.</p>
        {site.links.booking && <Meeting />}
        <address>
          <a
            href={site.links.whatsapp}
            data-event="whatsapp_click"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle /> WhatsApp · {site.whatsapp}
          </a>
          <a href={site.links.email} data-event="email_click">
            <Mail />
            {site.email}
          </a>
          <span>
            <MapPin />
            {site.address}
          </span>
        </address>
        <Socials />
      </div>
      <Form kind="contact" enabled={enabled("contact")} />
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
            <p>{site.role}</p>
            <p>
              Helping businesses approach marketing through strategy, research,
              data, and a deeper understanding of their customers.
            </p>
          </div>
          <div>
            <nav aria-label="Footer">
              {nav.map(([n, id]) => (
                <Link key={id} href={navHref(id, fromServices)}>
                  {n}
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
              WhatsApp · {site.whatsapp}
            </a>
            <Socials />
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} Shahid Mahmud. All rights reserved.
          </span>
          <Link href="/privacy">Privacy Policy</Link>
          <a
            className="back-top"
            href={fromServices ? "#services-top" : "#home"}
          >
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
