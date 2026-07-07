"use client";

import { useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#team", label: "Barbers" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3 text-cream">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-gold font-bebas text-[19px] tracking-[.02em] text-gold-light">
        FC
      </span>
      <span className="flex flex-col leading-[.95]">
        <span className="font-bebas text-[22px] tracking-[.06em]">FIRST CLASS</span>
        <span className="text-[9px] font-semibold tracking-[.42em] text-tan uppercase">
          Turkish Barber
        </span>
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-100 border-b border-gold/16 bg-ink/82 backdrop-blur-md">
      <div className="h-[3px] bg-[linear-gradient(90deg,#c8a24d,#8a6d2c_40%,#c8a24d)]" />
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-7 py-3.5">
        <Logo />
        <nav className="hidden items-center gap-7 text-[13px] font-semibold tracking-[.14em] text-cream-dim uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-cream-dim hover:text-gold-light">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#book"
            className="rounded-sm bg-gold px-[22px] py-3 text-xs font-bold tracking-[.12em] text-ink uppercase hover:bg-gold-lighter"
          >
            Book Now
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-none flex-col items-center justify-center gap-[5px] rounded-sm border border-gold/30 md:hidden"
          >
            <span
              className={
                "block h-[1.5px] w-5 bg-cream transition-transform " +
                (open ? "translate-y-[6.5px] rotate-45" : "")
              }
            />
            <span className={"block h-[1.5px] w-5 bg-cream transition-opacity " + (open ? "opacity-0" : "")} />
            <span
              className={
                "block h-[1.5px] w-5 bg-cream transition-transform " +
                (open ? "-translate-y-[6.5px] -rotate-45" : "")
              }
            />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-gold/16 bg-ink px-7 py-4 md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-sm px-2 py-3 text-sm font-semibold tracking-[.1em] text-cream-dim uppercase hover:bg-gold/10 hover:text-gold-light"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
