"use client";

import Image from "next/image";
import { useState } from "react";
import { formatINR, createCheckout } from "@/lib/commerce";
import type { Product } from "@/lib/products";
import { Lotus } from "./ornament";

export default function ProductPlate({ product, plate }: { product: Product; plate: string }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const variant = product.variants.find((v) => v.id === variantId)!;
  const [busy, setBusy] = useState(false);

  async function order() {
    setBusy(true);
    const res = await createCheckout([{ variantId, qty: 1 }]);
    window.open(res.url, "_blank", "noopener");
    setBusy(false);
  }

  return (
    <article className="plate flex flex-col" data-reveal>
      <div className="framed relative aspect-[5/4] overflow-hidden bg-[var(--color-paper-2)]">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 900px) 92vw, 32vw"
          className="object-cover"
        />
        <span className="t-data absolute top-3.5 left-3.5 bg-[color-mix(in_srgb,var(--color-paper)_88%,transparent)] px-2.5 py-1 text-[var(--color-brass)]">
          {plate}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="t-deva-display text-[1.15rem] leading-none text-[var(--color-brass)]">
          {product.devanagari}
        </p>
        <h3 className="t-h3 mt-1.5 text-[1.3rem]">{product.name}</h3>
        <p className="t-small mt-1 text-[var(--color-ink-2)]">{product.subtitle}</p>

        <p className="t-body mt-3.5 text-[0.94rem] text-[var(--color-ink-2)]">{product.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-x-3.5 gap-y-2">
          {product.claims.map((claim) => (
            <li key={claim} className="t-label flex items-center gap-1.5 text-[var(--color-leaf)]">
              <Lotus className="h-2.5 w-2.5" />
              {claim}
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-1.5 border-t border-[var(--rule)] pt-4">
          {product.specs.slice(0, 4).map((spec) => (
            <div key={spec.label} className="leader t-small text-[var(--color-ink-2)]">
              <span>{spec.label}</span>
              <i aria-hidden="true" />
              <span className="t-data text-[var(--color-ink)]">{spec.value}</span>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-6">
          {product.variants.length > 1 && (
            <fieldset className="mb-5">
              <legend className="t-label mb-2.5 text-[var(--color-brass)]">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const on = v.id === variantId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantId(v.id)}
                      aria-pressed={on}
                      className={`t-data min-h-[44px] rounded-[2px] border px-4 transition-[transform,background-color,border-color,color] duration-150 active:scale-[.97] ${
                        on
                          ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                          : "border-[var(--rule)] text-[var(--color-ink-2)] hover:border-[var(--color-brass)] hover:text-[var(--color-ink)]"
                      }`}
                    >
                      {v.size}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--rule)] pt-5">
            <p className="flex items-baseline gap-2.5">
              <span className="t-h3 num text-[1.6rem] leading-none">{formatINR(variant.price)}</span>
              {variant.mrp && (
                <span className="t-small num text-[var(--color-ink-2)] line-through">
                  {formatINR(variant.mrp)}
                </span>
              )}
              <span className="t-small text-[var(--color-ink-2)]">/ {variant.size}</span>
            </p>
            <button type="button" className="btn" onClick={order} disabled={busy}>
              {busy ? "Opening…" : "Order on WhatsApp"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
