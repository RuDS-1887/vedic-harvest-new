"use client";

import Image from "next/image";
import { useState } from "react";
import { formatINR, createCheckout } from "@/lib/commerce";
import type { Product } from "@/lib/products";

export default function ProductPlate({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const variant = product.variants.find((v) => v.id === variantId)!;
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const hasVariants = product.variants.length > 1;

  async function order() {
    setBusy(true);
    const res = await createCheckout([{ variantId, qty: 1 }]);
    window.open(res.url, "_blank", "noopener");
    setBusy(false);
  }

  return (
    <article
      className="plate flex flex-col overflow-hidden rounded-[22px] border border-[color-mix(in_srgb,var(--color-brass-2)_60%,transparent)]"
      data-reveal
    >
      <div className="framed relative aspect-[3/2] overflow-hidden bg-[var(--color-paper-2)]">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 900px) 92vw, 42vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="t-deva-display text-[1.1rem] leading-none text-[var(--color-brass)]">
          {product.devanagari}
        </p>
        <h3 className="t-h2 mt-2 text-[1.85rem] leading-[1.15]">{product.name}</h3>
        <p className="t-small mt-1.5 text-[var(--color-ink-2)]">{product.subtitle}</p>

        <p className="t-body mt-4 text-[0.98rem] text-[var(--color-ink-2)]">{product.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {product.claims.map((claim) => (
            <li
              key={claim}
              className="t-label flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[color-mix(in_srgb,var(--color-paper)_55%,transparent)] px-3 py-1.5 text-[var(--color-leaf)]"
            >
              <span aria-hidden="true" className="text-[0.55rem] leading-none">◆</span>
              {claim}
            </li>
          ))}
        </ul>

        <div className="mt-6 border-y border-[var(--rule)]">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="t-label flex w-full items-center justify-between py-4 text-[var(--color-ink)]"
          >
            <span className="flex items-center gap-2">
              Product details
              <span aria-hidden="true" className="text-sm font-normal normal-case tracking-normal text-[var(--color-brass)]">+</span>
            </span>
            <span aria-hidden="true" className="text-lg leading-none text-[var(--color-ink-2)]">
              {open ? "–" : "+"}
            </span>
          </button>
          {open && (
            <dl className="space-y-2 pb-5">
              {product.specs.slice(0, 5).map((spec) => (
                <div key={spec.label} className="leader t-small text-[var(--color-ink-2)]">
                  <span>{spec.label}</span>
                  <i aria-hidden="true" />
                  <span className="t-data text-[var(--color-ink)]">{spec.value}</span>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="mt-auto pt-6">
          {hasVariants && (
            <fieldset className="mb-6">
              <legend className="sr-only">Size</legend>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => {
                  const on = v.id === variantId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantId(v.id)}
                      aria-pressed={on}
                      className={`flex min-h-[52px] items-center gap-3 rounded-full border px-5 transition-colors active:scale-[.98] ${
                        on
                          ? "border-[var(--color-deep)] bg-[var(--color-deep)] text-[var(--color-paper)]"
                          : "border-[var(--rule)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-brass)]"
                      }`}
                    >
                      <span className="t-label">{v.size}</span>
                      <span
                        aria-hidden="true"
                        className={on ? "opacity-45" : "opacity-40"}
                      >
                        |
                      </span>
                      <span className="num text-[1.05rem] leading-none" style={{ fontFamily: "var(--font-display)" }}>
                        {formatINR(v.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            {!hasVariants ? (
              <p className="flex items-baseline gap-2">
                <span className="t-h2 num leading-none text-[1.9rem]">
                  {formatINR(variant.price)}
                </span>
                <span className="t-small text-[var(--color-ink-2)]">/ {variant.size}</span>
              </p>
            ) : (
              <span className="sr-only">{formatINR(variant.price)}</span>
            )}

            <div className={`flex flex-wrap gap-3 ${hasVariants ? "w-full" : ""}`}>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="btn btn--ghost"
              >
                View Details
              </button>
              <button type="button" className="btn" onClick={order} disabled={busy}>
                {busy ? "Opening…" : "Order on WhatsApp"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
