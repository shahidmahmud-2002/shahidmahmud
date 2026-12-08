"use client";
import { Text, useLanguage } from "@/components/Language";
import { useEffect, useSyncExternalStore } from "react";
import {
  consent,
  eventNames,
  track,
  tracking,
  type EventName,
} from "@/lib/events";
let started = false;
function activate() {
  if (started || !consent()) return;
  started = true;
  const load = (src: string) => {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  };
  window.dataLayer ||= [];
  if (tracking.gtm) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    load("https://www.googletagmanager.com/gtm.js?id=" + tracking.gtm);
  } else if (tracking.ga) {
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    }; // gtag's command queue requires an arguments object.
    window.gtag("js", new Date());
    window.gtag("config", tracking.ga, {
      send_page_view: true,
      allow_google_signals: false,
    });
    load("https://www.googletagmanager.com/gtag/js?id=" + tracking.ga);
  }
  if (tracking.pixel) {
    const fbq: NonNullable<Window["fbq"]> = function (...args) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    window.fbq = fbq;
    fbq("init", tracking.pixel);
    fbq("track", "PageView");
    load("https://connect.facebook.net/en_US/fbevents.js");
  }
}
const changeEvent = "sm-consent-updated";
function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(changeEvent, callback);
    window.removeEventListener("storage", callback);
  };
}
function getMode() {
  if (!Object.values(tracking).some(Boolean)) return "off";
  try {
    return localStorage.getItem("sm-tracking") ? "manage" : "ask";
  } catch {
    return "off";
  }
}
export function Analytics() {
  const { t } = useLanguage();
  const mode = useSyncExternalStore(subscribe, getMode, () => "off");
  useEffect(() => {
    if (!Object.values(tracking).some(Boolean)) return;
    activate();
    const click = (e: MouseEvent) => {
      const ev = (
        e.target instanceof Element ? e.target.closest("[data-event]") : null
      )?.getAttribute("data-event") as EventName;
      if (eventNames.includes(ev)) track(ev);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  const choose = (yes: boolean) => {
    try {
      localStorage.setItem("sm-tracking", yes ? "yes" : "no");
    } catch {
      return;
    }
    window.dispatchEvent(new Event(changeEvent));
    if (yes) activate();
    else if (started) location.reload();
  };
  if (mode === "off") return null;
  return mode === "manage" ? (
    <button
      className="consent-settings"
      onClick={() => {
        localStorage.removeItem("sm-tracking");
        if (started) location.reload();
        else window.dispatchEvent(new Event(changeEvent));
      }}
    >
      <Text>Privacy choices</Text>
    </button>
  ) : (
    <aside className="consent" aria-label={t("Tracking preferences")}>
      <p>
        <Text>Allow optional analytics and advertising measurement?</Text>
      </p>
      <div>
        <button onClick={() => choose(false)}>
          <Text>Decline</Text>
        </button>
        <button onClick={() => choose(true)}>
          <Text>Allow</Text>
        </button>
      </div>
    </aside>
  );
}
