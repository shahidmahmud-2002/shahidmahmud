import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/profile";
import { site } from "@/config/site";

export function ServiceDetails({
  service,
}: {
  service: (typeof services)[number];
}) {
  const message =
    "Hi Shahid, I’d like to discuss " + service.title + " for my business.";
  return (
    <>
      <p>{service.body}</p>
      <ul className="tags">
        {service.areas.map((area) => (
          <li key={area}>{area}</li>
        ))}
      </ul>
      <a
        className="btn service-inquiry"
        href={site.links.whatsapp + "?text=" + encodeURIComponent(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-event="whatsapp_click"
        aria-label={"Discuss " + service.title + " on WhatsApp"}
      >
        Discuss on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </>
  );
}
