import Link from "next/link";
import Image from "next/image";
import { BUSINESS, DELIVERY_CITIES } from "@/lib/products";
import { BorderBand } from "./ornament";

export default function SiteFooter() {
  return (
    <footer className="bg-[var(--color-deep)] text-[var(--color-paper)]">
      <BorderBand className="opacity-45" />
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/brand/mark.webp" alt="" width={44} height={25} className="h-6 w-auto" />
            <span className="brand-mark !text-[var(--color-paper)]">Vedic Harvest</span>
          </div>
          <p className="t-body mt-4 max-w-[34ch] text-[0.95rem] text-[color-mix(in_srgb,var(--color-paper)_72%,transparent)]">
            {BUSINESS.tagline}. Made in small batches in Narsanda, Gujarat.
          </p>
          <p className="t-guj-calli mt-5 text-[1.4rem] leading-none text-[var(--color-brass-2)]">
            નરસંડા થી, પ્રેમ સાથે
          </p>
          <p className="t-data mt-6 text-[color-mix(in_srgb,var(--color-brass-2)_90%,transparent)]">
            FSSAI Lic. No. {BUSINESS.fssai}
          </p>
        </div>

        <div>
          <h2 className="t-label text-[var(--color-brass-2)]">Reach us</h2>
          <ul className="mt-2 text-[0.95rem]">
            <li>
              <a href={`tel:${BUSINESS.phoneHref}`} className="link-draw inline-flex min-h-[44px] items-center">
                {BUSINESS.phone}
              </a>
            </li>
            <li>
              <a href={`tel:${BUSINESS.altPhoneHref}`} className="link-draw inline-flex min-h-[44px] items-center">
                {BUSINESS.altPhone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="link-draw inline-flex min-h-[44px] items-center">
                {BUSINESS.email}
              </a>
            </li>
          </ul>
          <h2 className="t-label mt-8 text-[var(--color-brass-2)]">We deliver to</h2>
          <p className="mt-3 text-[0.95rem] text-[color-mix(in_srgb,var(--color-paper)_72%,transparent)]">
            {DELIVERY_CITIES.join(", ")}
          </p>
        </div>

        <div>
          <h2 className="t-label text-[var(--color-brass-2)]">Browse</h2>
          <ul className="mt-2 text-[0.95rem]">
            {[
              ["/#products", "Shop"],
              ["/#method", "The Method"],
              ["/#proof", "Purity & testing"],
              ["/#story", "Our Story"],
              ["/#questions", "Questions"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link-draw inline-flex min-h-[44px] items-center">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[color-mix(in_srgb,var(--color-brass)_30%,transparent)]">
        <div className="wrap flex flex-col gap-2 py-5 text-[0.78rem] text-[color-mix(in_srgb,var(--color-paper)_60%,transparent)] md:flex-row md:items-center md:justify-between">
          <p>
            © {BUSINESS.copyrightYear} {BUSINESS.legalName} · {BUSINESS.address} ·{" "}
            Country of origin: {BUSINESS.country}
          </p>
          <p className="t-data">Packed &amp; marketed by {BUSINESS.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
