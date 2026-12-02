"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const NAV = [
  { href: "/#products", label: "Shop" },
  { href: "/#method", label: "The Method" },
  { href: "/#proof", label: "Purity" },
  { href: "/#story", label: "Our Story" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    // Floats over the hero scene. No background at any scroll position —
    // the courtyard reads straight through it.
    <header data-header className="site-header absolute inset-x-0 top-0 z-50">
      <div className="site-header__bar">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Vedic Harvest, home"
        >
          <Image
            src="/brand/mark.webp"
            alt=""
            width={44}
            height={25}
            priority
            className="site-header__mark w-auto"
          />
          <span className="brand-mark">Vedic Harvest</span>
        </Link>

        <nav aria-label="Primary" className="site-header__nav">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="link-draw t-nav">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/#products" className="btn btn--nav hidden md:inline-flex">
            Order Now
          </Link>
          <button
            type="button"
            className="btn btn--ghost !min-h-[44px] !px-3 md:hidden"
            aria-expanded={open}
            aria-controls="m-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 20 14" width="20" height="14" fill="none" aria-hidden="true">
              <path
                d={open ? "M3 2 L17 12 M17 2 L3 12" : "M1 2h18M1 7h18M1 12h18"}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* mobile sheet — this one does need a surface, or it is unreadable */}
      <div
        id="m-nav"
        hidden={!open}
        className="border-y border-[var(--rule)] bg-[var(--color-paper)] md:hidden"
      >
        <nav aria-label="Primary, mobile" className="wrap flex flex-col py-2">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="t-h3 border-b border-[var(--rule)] py-3.5 last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/#products" onClick={() => setOpen(false)} className="btn my-4 w-full">
            Order Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
