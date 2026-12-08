"use client";
import { Text, useLanguage } from "@/components/Language";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/profile";
import { site } from "@/config/site";

export function ServiceDetails({
  service,
}: {
  service: (typeof services)[number];
}) {
  const { language, t } = useLanguage();
  const message =
    language === "bn"
      ? "হ্যালো শাহিদ, আমার বিজনেসের জন্য " + t(service.title) + " নিয়ে কথা বলতে চাই।"
      : "Hi Shahid, I’d like to discuss " + service.title + " for my business.";
  return (
    <>
      <p>
        <Text>{service.body}</Text>
      </p>
      <ul className="tags">
        {service.areas.map((area) => (
          <li key={area}>
            <Text>{area}</Text>
          </li>
        ))}
      </ul>
      <a
        className="btn service-inquiry"
        href={site.links.whatsapp + "?text=" + encodeURIComponent(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-event="whatsapp_click"
        aria-label={
          language === "bn"
            ? t(service.title) + " নিয়ে WhatsApp-এ কথা বলুন"
            : "Discuss " + service.title + " on WhatsApp"
        }
      >
        <Text>Discuss on WhatsApp</Text>{" "}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </>
  );
}
