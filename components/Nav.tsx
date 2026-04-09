"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-hairline"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="w-2 h-2 bg-rust rounded-full group-hover:scale-150 transition-transform duration-500" />
          <span className="font-display text-xl tracking-tight font-medium">
            Conduit
          </span>
        </a>
        <div className="hidden md:flex items-center gap-10 label text-paper/70">
          <a href="#process" className="crawl-link hover:text-paper transition-colors">
            Process
          </a>
          <a href="#proof" className="crawl-link hover:text-paper transition-colors">
            Proof
          </a>
          <a href="#pricing" className="crawl-link hover:text-paper transition-colors">
            Pricing
          </a>
          <a href="#faq" className="crawl-link hover:text-paper transition-colors">
            FAQ
          </a>
        </div>
        <a href="#inquiry" className="btn-primary text-[11px] py-3 px-5">
          Start a build <span className="ml-1">→</span>
        </a>
      </div>
    </nav>
  );
}
