"use client";
import { Text, LanguageSwitch, useLanguage } from "@/components/Language";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Meeting, Wordmark } from "./UI";
import { nav, navHref } from "@/config/site";
export function Header({ fromServices = false }: { fromServices?: boolean }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      if (fromServices) return;
      let current = "home";
      const visible = nav
        .map(([, id]) => document.getElementById(id))
        .filter((el) => el !== null)
        .sort((a, b) => a.offsetTop - b.offsetTop);
      for (const el of visible)
        if (el.getBoundingClientRect().top < Math.min(innerHeight * 0.35, 260))
          current = el.id;
      setActive(current);
    };
    const resize = () => {
      if (innerWidth > 1000) setOpen(false);
      update();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
    };
  }, [fromServices]);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="shell bar">
        <div onClick={() => setOpen(false)}>
          <Wordmark home={navHref("home", fromServices)} />
        </div>
        <nav
          id="primary-nav"
          className={open ? "open" : ""}
          aria-label={t("Main navigation")}
        >
          {nav.map(([name, id]) => (
            <Link
              key={id}
              aria-current={
                fromServices
                  ? id === "services"
                    ? "page"
                    : undefined
                  : active === id
                    ? "location"
                    : undefined
              }
              href={navHref(id, fromServices)}
              onClick={() => setOpen(false)}
            >
              <Text>{name}</Text>
            </Link>
          ))}
        </nav>
        <div
          className="nav-actions"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <LanguageSwitch />
          <Meeting
            className="btn btn-small"
            contact={navHref("contact", fromServices)}
          />
          <button
            ref={toggle}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={t(open ? "Close menu" : "Open menu")}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
