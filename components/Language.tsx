"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import bengali from "@/data/bn.json";
import { site } from "@/config/site";

type Language = "en" | "bn";
const LanguageContext = createContext<Language>("en");
const dictionary: Record<string, string> = bengali;
const key = "sm-language";
let sessionChoice: Language | undefined;

function current(): Language {
  try {
    return localStorage.getItem(key) === "bn" ? "bn" : (sessionChoice ?? "en");
  } catch {
    return sessionChoice ?? "en";
  }
}
function listen(refresh: () => void) {
  function sync(event: StorageEvent) {
    if (event.key === key || event.key === null) {
      sessionChoice = undefined;
      refresh();
    }
  }
  window.addEventListener(key, refresh);
  window.addEventListener("storage", sync);
  return () => {
    window.removeEventListener(key, refresh);
    window.removeEventListener("storage", sync);
  };
}
function select(language: Language) {
  sessionChoice = language;
  try {
    localStorage.setItem(key, language);
  } catch {
    // The switch still works when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(key));
}
function translate(language: Language, text: string) {
  return language === "bn" ? (dictionary[text] ?? text) : text;
}
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(listen, current, (): Language => "en");
  useEffect(() => {
    const url = new URL(window.location.href);
    const requested = url.searchParams.get("lang");
    if (requested !== "bn" && requested !== "en") return;
    select(requested);
    url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    const titles = [
      site.title,
      "Marketing Services | Shahid Mahmud",
      "Privacy Policy | Shahid Mahmud",
      "Inquiry inbox | Shahid Mahmud",
      "Page not found | Shahid Mahmud",
    ];
    function syncTitle() {
      const currentTitle = document.title;
      const original = titles.find(
        (title) => title === currentTitle || dictionary[title] === currentTitle,
      );
      if (original && translate(language, original) !== currentTitle) {
        document.title = translate(language, original);
      }
    }
    // Next can replace the title after hydration or a client-side navigation.
    syncTitle();
    const observer = new MutationObserver(syncTitle);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, [language]);
  return (
    <LanguageContext.Provider value={language}>
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  const language = useContext(LanguageContext);
  return { language, t: (text: string) => translate(language, text) };
}
export function Text({ children }: { children: string }) {
  return useLanguage().t(children);
}
export function LocalNumber({
  value,
  padded = false,
}: {
  value: number;
  padded?: boolean;
}) {
  const { language } = useLanguage();
  return value.toLocaleString(language === "bn" ? "bn-BD" : "en-US", {
    minimumIntegerDigits: padded ? 2 : 1,
    useGrouping: false,
  });
}
export function LanguageSwitch() {
  const { language } = useLanguage();
  return (
    <div
      className="language-switch"
      role="group"
      aria-label={language === "bn" ? "ভাষা" : "Language"}
    >
      <button
        type="button"
        lang="en"
        aria-pressed={language === "en"}
        onClick={() => select("en")}
      >
        English
      </button>
      <button
        type="button"
        lang="bn"
        aria-pressed={language === "bn"}
        onClick={() => select("bn")}
      >
        বাংলা
      </button>
    </div>
  );
}
