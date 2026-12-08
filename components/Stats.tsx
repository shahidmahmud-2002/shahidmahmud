"use client";
import { useEffect, useRef } from "react";
import { useLanguage } from "./Language";
import { stats } from "@/data/profile";
export function Stats() {
  const { language, t } = useLanguage();
  const locale = language === "bn" ? "bn-BD" : "en-US";
  const ref = useRef<HTMLDListElement>(null);
  useEffect(() => {
    const root = ref.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || preference.matches || !window.IntersectionObserver) return;
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 700);
        root.querySelectorAll<HTMLElement>("[data-value]").forEach((el, i) => {
          el.textContent = Math.round(
            stats[i].value * (1 - (1 - t) ** 3),
          ).toLocaleString(locale);
        });
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(root);
    function finishOnReducedMotion() {
      if (!preference.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      root?.querySelectorAll<HTMLElement>("[data-value]").forEach((el, i) => {
        el.textContent = stats[i].value.toLocaleString(locale);
      });
    }
    preference.addEventListener("change", finishOnReducedMotion);
    return () => {
      preference.removeEventListener("change", finishOnReducedMotion);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [locale]);
  return (
    <div className="stat-band">
      <dl className="shell stats" ref={ref}>
        {stats.map((s) => (
          <div key={t(s.label)}>
            <dt>{t(s.label)}</dt>
            <dd>
              <span className="sr-only">
                {s.prefix}
                {s.value.toLocaleString(locale)}
                {t(s.suffix)}
              </span>
              <span aria-hidden="true">
                {s.prefix}
                <span data-value>{s.value.toLocaleString(locale)}</span>
                {t(s.suffix)}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
