"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#process", label: "Process" },
  { href: "#proof", label: "Proof" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-ink/90 backdrop-blur-md border-b border-hairline"
          : "bg-transparent"
      }`}
      style={{
        paddingTop: "max(0.75rem, env(safe-area-inset-top))",
      }}
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 py-3 sm:py-5 flex items-center justify-between gap-2">
        <a href="#top" className="flex items-center gap-3 group min-h-[44px] min-w-0">
          <span className="w-2 h-2 bg-rust rounded-full shrink-0 group-hover:scale-150 transition-transform duration-500" />
          <span className="font-display text-lg sm:text-xl tracking-tight font-medium truncate">
            Conduit
          </span>
        </a>
        <div className="hidden md:flex items-center gap-10 label text-paper/70">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="crawl-link hover:text-paper transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-sm border border-hairline text-paper/90 label hover:bg-paper/10 active:bg-paper/15 transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">
              {menuOpen ? "Close navigation menu" : "Open navigation menu"}
            </span>
            <span className="flex flex-col gap-1.5 w-5" aria-hidden>
              <span
                className={`block h-px bg-paper transition-transform origin-center ${
                  menuOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px bg-paper transition-opacity ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-px bg-paper transition-transform origin-center ${
                  menuOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
          <a
            href="#inquiry"
            className="btn-primary text-[10px] sm:text-[11px] py-3 px-4 sm:px-5 whitespace-nowrap"
          >
            Start a build <span className="ml-0.5 sm:ml-1">→</span>
          </a>
        </div>
      </div>

      <div
        id="mobile-nav-panel"
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-out border-b border-hairline bg-ink/95 backdrop-blur-md ${
          menuOpen ? "max-h-[min(70vh,28rem)]" : "max-h-0 border-b-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="px-4 pb-6 pt-2 flex flex-col gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              tabIndex={menuOpen ? 0 : -1}
              className="min-h-[48px] flex items-center label text-paper/85 py-3 px-2 -mx-2 rounded-sm hover:bg-paper/10 active:bg-paper/15 transition-colors border-b border-hairline/50 last:border-0"
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
