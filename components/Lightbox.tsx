"use client";
import { Text, useLanguage } from "@/components/Language";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Study } from "@/data/publishing";
import { track } from "@/lib/events";
export function Lightbox({
  picture,
}: {
  picture: NonNullable<Study["screenshot"]>;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null),
    [zoom, setZoom] = useState(false);
  return (
    <>
      <button
        className="study-image"
        type="button"
        onClick={() => {
          setZoom(false);
          ref.current?.showModal();
          track("case_study_view");
        }}
        aria-label={t("Enlarge") + " " + t(picture.alt)}
      >
        <Image
          {...picture}
          alt={t(picture.alt)}
          sizes="(max-width: 760px) 90vw, 600px"
        />
      </button>
      <dialog ref={ref} aria-label={t(picture.alt)} className="lightbox">
        <div>
          <button onClick={() => setZoom(!zoom)} aria-pressed={zoom}>
            {t(zoom ? "Fit image" : "Zoom in")}
          </button>
          <button onClick={() => ref.current?.close()}>
            <Text>Close</Text>
          </button>
        </div>
        <section
          className={zoom ? "zoom" : ""}
          tabIndex={0}
          aria-label={t("Screenshot")}
        >
          <Image {...picture} alt={t(picture.alt)} unoptimized />
        </section>
      </dialog>
    </>
  );
}
