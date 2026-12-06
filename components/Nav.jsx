"use client";

import { useEffect, useState } from "react";
import { HARPER_URL } from "@/lib/content";

export default function Nav({ variant = "purple" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const light = variant === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-nav nav${light ? " nav--light" : ""}${scrolled ? " scrolled" : ""}`}
      >
        <div className="wrap nav-inner">
          <div className="nav-side left">
            <a
              className="btn btn-violet btn-sm"
              href={HARPER_URL}
              target="_blank"
              rel="noopener"
            >
              Order
            </a>
          </div>

          <a className="brand" href={light ? "/" : "#top"} aria-label="LIFELINE" />

          <div className="nav-side right">
            <button
              className="nav-burger"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg width="40" height="12" viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M0 3h40M0 9h40" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <nav className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="wrap nav-inner mobile-menu-bar">
          <div className="nav-side right">
            <button className="nav-burger mclose" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg width="40" height="20" viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M11 1l18 18M29 1L11 19" />
              </svg>
            </button>
          </div>
        </div>
        <a href="/" onClick={() => setOpen(false)}>Home</a>
        <a href="/about" onClick={() => setOpen(false)}>About</a>
        <a href="/events" onClick={() => setOpen(false)}>Events</a>
        <a href="/contact" onClick={() => setOpen(false)}>Contact</a>
        <a
          href={HARPER_URL}
          target="_blank"
          rel="noopener"
          onClick={() => setOpen(false)}
          style={{ color: "var(--nav-violet)" }}
        >
          Order →
        </a>
      </nav>
    </>
  );
}
