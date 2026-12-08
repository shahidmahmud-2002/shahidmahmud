"use client";
import { Text, useLanguage } from "@/components/Language";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowDownRight, Flag, Play, MapPin } from "lucide-react";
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
  const { t } = useLanguage();
  return (
    <Link className="wordmark" href={home} aria-label={t("Shahid Mahmud home")}>
      <Text>Shahid Mahmud</Text>
      <span>.</span>
    </Link>
  );
}
export function Meeting({
  className = "btn",
  contact = "#contact",
}: {
  className?: string;
  contact?: string;
}) {
  return (
    <Link
      className={className}
      href={site.links.booking || contact}
      target={site.links.booking ? "_blank" : undefined}
      rel={site.links.booking ? "noopener noreferrer" : undefined}
      data-event="book_meeting"
    >
      <Text>Book a Meeting</Text> <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
const socials = [
  [
    "facebook",
    "Facebook Profile",
    site.links.facebookProfile,
    <b key="f" className="facebook">
      f
    </b>,
  ],
  [
    "facebook",
    "Facebook Page",
    site.links.facebookPage,
    <Flag key="p" size={16} />,
  ],
  [
    "linkedin",
    "LinkedIn",
    site.links.linkedin,
    <b key="l" className="linkedin">
      in
    </b>,
  ],
  ["youtube", "YouTube", site.links.youtube, <Play key="y" size={16} />],
  [
    "instagram",
    "Instagram",
    site.links.instagram,
    <svg
      key="i"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>,
  ],
  [
    "whatsapp",
    "WhatsApp",
    site.links.whatsapp,
    <svg key="w" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3.3 20.8l1.3-4.5a9 9 0 1 1 3.5 3.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8.3 7c-.5.3-.9.9-.9 1.6 0 2.9 4.6 7.8 7.8 7.8.9 0 1.7-.6 1.9-1.5.1-.3 0-.5-.3-.6l-2-1c-.3-.1-.5-.1-.7.2l-.7.9c-1.6-.7-3-2-3.9-3.7l.8-.9c.2-.2.2-.4.1-.7l-.9-2c-.2-.4-.8-.4-1.2-.1z"
        fill="currentColor"
      />
    </svg>,
  ],
] as const;
export function Socials() {
  const { t } = useLanguage();
  return (
    <div className="socials">
      {socials.map(([brand, label, url, icon]) =>
        url ? (
          <a
            key={label}
            data-brand={brand}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(label)}
            data-event={
              brand === "whatsapp" ? "whatsapp_click" : "social_click"
            }
          >
            {icon}
          </a>
        ) : (
          <span
            key={label}
            data-brand={brand}
            role="img"
            tabIndex={0}
            aria-label={t(label) + " (" + t("Link pending") + ")"}
            title={t(label) + " · " + t("Link pending")}
          >
            {icon}
          </span>
        ),
      )}
    </div>
  );
}
export function Portrait({ about = false }: { about?: boolean }) {
  const { t } = useLanguage();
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
          alt={t(
            photo ? "Shahid Mahmud" : "Shahid Mahmud’s typographic monogram",
          )}
          sizes={
            about
              ? "(max-width: 760px) 94vw, 38vw"
              : "(max-width: 760px) 94vw, 47vw"
          }
          preload={!about}
        />
        {about && (
          <>
            <i className="crop tl" aria-hidden="true" />
            <i className="crop br" aria-hidden="true" />
          </>
        )}
      </div>
      <figcaption>
        <span>
          <MapPin size={14} /> <Text>{site.location}</Text>
        </span>
        <ArrowDownRight size={16} aria-hidden="true" />
      </figcaption>
    </figure>
  );
}
