"use client";
import { useEffect } from "react";

/** Content stays visible before hydration, during keyboard navigation, and with reduced motion. */
export function PageMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const setup = () => {
      observer?.disconnect();
      if (preference.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.animate(
            [
              { opacity: 0.72, transform: "translateY(15px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 540, easing: "cubic-bezier(.2,.7,.2,1)" },
          );
          observer?.unobserve(target);
        }
      });
      document
        .querySelectorAll(
          ".block h2, .timeline li, .columns > div, .service, .step, .venture, blockquote, main form, footer .footer-top",
        )
        .forEach((el) => observer?.observe(el));
    };
    setup();
    preference.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", setup);
    };
  }, []);
  return null;
}
