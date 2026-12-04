"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Study } from "@/data/publishing";
import { track } from "@/lib/events";
export function Lightbox({
  picture,
}: {
  picture: NonNullable<Study["screenshot"]>;
}) {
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
        aria-label={"Enlarge " + picture.alt}
      >
        <Image
          {...picture}
          alt={picture.alt}
          sizes="(max-width: 760px) 90vw, 600px"
        />
      </button>
      <dialog ref={ref} aria-label={picture.alt} className="lightbox">
        <div>
          <button onClick={() => setZoom(!zoom)} aria-pressed={zoom}>
            {zoom ? "Fit image" : "Zoom in"}
          </button>
          <button onClick={() => ref.current?.close()}>Close</button>
        </div>
        <section
          className={zoom ? "zoom" : ""}
          tabIndex={0}
          aria-label="Screenshot"
        >
          <Image {...picture} alt={picture.alt} unoptimized />
        </section>
      </dialog>
    </>
  );
}
