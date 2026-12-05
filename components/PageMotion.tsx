"use client";
import { useEffect } from "react";

const entrances = [
  ".stats > div",
  ".block .eyebrow",
  ".block h2",
  ".block p",
  ".block h3",
  ".portrait-about",
  ".timeline li",
  ".columns > div",
  ".service",
  ".step",
  ".venture",
  "blockquote",
  ".philosophy > svg",
  ".markets li",
  ".block > .tags li",
  "main form",
  ".block address",
  ".block .socials",
  ".block .btn",
  ".block article",
  "footer .footer-top > div",
  ".footer-bottom",
  ".privacy > *",
].join(", ");

export function PageMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const played = new WeakSet<Element>();
    const running = new Set<Animation>();
    let observer: IntersectionObserver | undefined;

    function stop() {
      observer?.disconnect();
      for (const animation of running) animation.cancel();
      running.clear();
    }

    function setup() {
      stop();
      if (preference.matches || !window.IntersectionObserver) return;
      observer = new IntersectionObserver((entries) => {
        if (preference.matches) return;
        const siblings = new Map<Element | null, number>();
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || played.has(target)) continue;
          observer?.unobserve(target);
          played.add(target);
          if (target.matches(".timeline li, .philosophy > svg")) {
            target.setAttribute("data-entered", "");
          }
          const position = siblings.get(target.parentElement) || 0;
          siblings.set(target.parentElement, position + 1);
          const animation = target.animate(
            [
              { opacity: 0.72, translate: "0 10px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 420,
              delay: Math.min(position, 3) * 45,
              easing: "cubic-bezier(.2,.7,.2,1)",
              fill: "backwards",
            },
          );
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        }
      });
      for (const el of document.querySelectorAll(entrances)) {
        // Cards, forms and timeline entries move as a single reading unit.
        if (!played.has(el) && !el.parentElement?.closest(entrances))
          observer.observe(el);
      }
    }
    setup();
    preference.addEventListener("change", setup);
    return () => {
      preference.removeEventListener("change", setup);
      stop();
    };
  }, []);
  return null;
}
