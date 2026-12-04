import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDownRight,
  Flag,
  Play,
  Camera,
  MapPin,
} from "lucide-react";
import { site } from "@/config/site";

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <i aria-hidden="true" />
      {children}
    </p>
  );
}
export function Wordmark({ home = "#home" }: { home?: string }) {
  return (
    <a className="wordmark" href={home} aria-label="Shahid Mahmud home">
      Shahid Mahmud<span>.</span>
    </a>
  );
}
export function Meeting({ className = "btn" }: { className?: string }) {
  return (
    <a
      className={className}
      href={site.links.booking || "#contact"}
      target={site.links.booking ? "_blank" : undefined}
      rel={site.links.booking ? "noopener noreferrer" : undefined}
      data-event="book_meeting"
    >
      Book a Meeting <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}
const socials = [
  [
    "Facebook Profile",
    site.links.facebookProfile,
    <b key="f" className="facebook">
      f
    </b>,
  ],
  ["Facebook Page", site.links.facebookPage, <Flag key="p" size={16} />],
  [
    "LinkedIn",
    site.links.linkedin,
    <b key="l" className="linkedin">
      in
    </b>,
  ],
  ["YouTube", site.links.youtube, <Play key="y" size={16} />],
  ["Instagram", site.links.instagram, <Camera key="i" size={17} />],
] as const;
export function Socials() {
  return (
    <div className="socials">
      {socials.map(([label, url, icon]) =>
        url ? (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            data-event="social_click"
          >
            {icon}
          </a>
        ) : (
          <span
            key={label}
            role="img"
            aria-label={label + " (link pending)"}
            title={label + " · Link pending"}
          >
            {icon}
          </span>
        ),
      )}
    </div>
  );
}
export function Portrait({ about = false }: { about?: boolean }) {
  const photo = about
    ? site.aboutPortrait || site.heroPortrait
    : site.heroPortrait;
  return (
    <figure
      className={"portrait " + (about ? "portrait-about" : "cover-portrait")}
    >
      <div
        className="portrait-image"
        data-cutout={
          (!about && photo.endsWith("/shahid-mahmud.webp")) || undefined
        }
      >
        {!about && <div className="portrait-disc" aria-hidden="true" />}
        <Image
          fill
          src={photo || "/images/monogram.webp"}
          alt={photo ? "Shahid Mahmud" : "Shahid Mahmud’s typographic monogram"}
          sizes={
            about
              ? "(max-width: 760px) 94vw, 38vw"
              : "(max-width: 760px) 94vw, 47vw"
          }
          preload={!about}
        />
        <i className="crop tl" aria-hidden="true" />
        <i className="crop br" aria-hidden="true" />
      </div>
      <figcaption>
        <span>
          <MapPin size={14} /> {site.location}
        </span>
        <ArrowDownRight size={16} aria-hidden="true" />
      </figcaption>
    </figure>
  );
}
