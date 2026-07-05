import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/constants/testIds";
import { track } from "@/lib/analytics";

const links = [
  { id: "shows", label: "Live Shows", to: "#live-shows", testId: NAV.linkShows },
  { id: "events", label: "Private Events", to: "#private-events", testId: NAV.linkEvents },
  { id: "brand", label: "Brand", to: "#brand-experiences", testId: NAV.linkBrand },
  { id: "portfolio", label: "Portfolio", to: "#portfolio", testId: NAV.linkPortfolio },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (hash) => {
    setOpen(false);
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    track("nav_click", { hash });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        <button
          data-testid={NAV.logo}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex items-center gap-3 cursor-pointer"
        >
          <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_16px_2px_rgba(212,175,55,0.7)]" />
          <span className="font-display italic text-white text-lg tracking-tight">
            This Moment
          </span>
          <span className="hidden md:inline text-[10px] tracking-[0.35em] text-white/40 uppercase pl-2 border-l border-white/10">
            Studio · V3
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={l.testId}
              onClick={() => scrollTo(l.to)}
              className="text-[11px] tracking-[0.28em] uppercase text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              {l.label}
            </button>
          ))}
          <button
            data-testid={NAV.bookCta}
            onClick={() => scrollTo("#book")}
            className="text-[11px] tracking-[0.28em] uppercase px-5 py-2.5 bg-gold text-ink-950 hover:bg-white transition-colors font-medium cursor-pointer"
          >
            Book the Moment
          </button>
        </nav>

        <button
          data-testid={NAV.mobileToggle}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-white cursor-pointer"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid={NAV.mobileMenu}
          className="md:hidden glass-strong border-t border-white/10 px-6 py-6 flex flex-col gap-5"
        >
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`${l.testId}-mobile`}
              onClick={() => scrollTo(l.to)}
              className="text-left text-sm tracking-[0.2em] uppercase text-white/80"
            >
              {l.label}
            </button>
          ))}
          <button
            data-testid={`${NAV.bookCta}-mobile`}
            onClick={() => scrollTo("#book")}
            className="mt-2 text-xs tracking-[0.28em] uppercase px-5 py-3 bg-gold text-ink-950 font-medium text-left"
          >
            Book the Moment →
          </button>
        </div>
      )}
    </header>
  );
}
