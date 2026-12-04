"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Meeting, Wordmark } from "./UI";
import { nav } from "@/config/site";
export function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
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
  }, []);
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
          <Wordmark />
        </div>
        <nav
          id="primary-nav"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {nav.map(([name, id]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div
          className="nav-actions"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <Meeting className="btn btn-small" />
          <button
            ref={toggle}
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
