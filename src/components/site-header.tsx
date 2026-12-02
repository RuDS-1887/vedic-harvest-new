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
    <header data-header data-stuck="false" className="group/h sticky top-0 z-50">
      <div className="border-b border-[var(--rule)] bg-[color-mix(in_srgb,var(--color-paper)_92%,transparent)] backdrop-blur-[6px] transition-colors duration-300 group-data-[stuck=true]/h:bg-[color-mix(in_srgb,var(--color-paper)_97%,transparent)]">
        <div className="wrap flex items-center justify-between gap-6 py-3">
          <Link href="/" className="-my-1 flex shrink-0 items-center gap-2.5 py-2.5" aria-label="Vedic Harvest, home">
            <Image
              src="/brand/mark.webp"
              alt=""
              width={44}
              height={25}
              priority
              className="h-6 w-auto"
            />
            <span className="brand-mark">Vedic Harvest</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="link-draw t-nav">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/#products" className="btn hidden md:inline-flex">
              Order now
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

        {/* mobile sheet */}
        <div
          id="m-nav"
          hidden={!open}
          className="border-t border-[var(--rule)] bg-[var(--color-paper)] md:hidden"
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
              Order now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
