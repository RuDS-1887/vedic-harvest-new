import { reviews, REVIEWS_MODE, type Review } from "@/lib/products";
import { BorderBand, Lotus } from "./ornament";

/** Two initials from a name, for the brass monogram disc. */
function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/** A drawn five-mark rating. Inline SVG, not a unicode glyph. */
function Stars({ rating }: { rating: number }) {
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="inline-flex items-center gap-[3px]" role="img" aria-label={`${n} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          width="13"
          height="13"
          aria-hidden="true"
          className={
            i <= n
              ? "text-[var(--color-saffron)]"
              : "text-[color-mix(in_srgb,var(--color-brass)_26%,transparent)]"
          }
        >
          <path
            fill="currentColor"
            d="M10 1.6l2.37 4.8 5.3.77-3.83 3.74.9 5.28L10 13.47l-4.74 2.5.9-5.28L2.33 7.17l5.3-.77z"
          />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="mq__card plate flex w-[20rem] shrink-0 flex-col rounded-2xl p-6 text-left text-[var(--color-ink)] md:w-[22rem]">
      <div className="flex items-center gap-3.5">
        <span aria-hidden="true" className="mq__mono">
          {initials(r.name)}
        </span>
        <div className="min-w-0">
          <figcaption className="t-h3 text-[1.05rem] leading-tight text-[var(--color-ink)]">
            {r.name}
          </figcaption>
          <p className="t-data mt-0.5 text-[var(--color-ink-2)]">{r.place}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Stars rating={r.rating} />
        <span className="t-label inline-flex items-center gap-1.5 text-[var(--color-leaf)]">
          <Lotus className="h-2.5 w-2.5" />
          {r.product}
        </span>
      </div>

      <blockquote className="t-body mt-4 text-[0.95rem] text-[var(--color-ink)]">
        {r.body}
      </blockquote>
    </figure>
  );
}

/** One marquee row: the real cards, then an aria-hidden duplicate so the
 *  loop is seamless. The duplicate is dropped under reduced motion. */
function Row({ items, reverse = false }: { items: Review[]; reverse?: boolean }) {
  return (
    <div className={`mq${reverse ? " mq--reverse" : ""}`}>
      <ul className="mq__group">
        {items.map((r, i) => (
          <li key={i}>
            <ReviewCard r={r} />
          </li>
        ))}
      </ul>
      <ul className="mq__group" aria-hidden="true" data-dup="true">
        {items.map((r, i) => (
          <li key={`dup-${i}`}>
            <ReviewCard r={r} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Reviews() {
  if (!reviews.length) return null;

  const half = Math.ceil(reviews.length / 2);
  const rowA = reviews.slice(0, half);
  const rowB = reviews.slice(half);

  return (
    <section
      id="reviews"
      className="section relative overflow-hidden bg-[var(--color-deep)] text-[var(--color-paper)]"
    >
      <BorderBand className="absolute inset-x-0 top-0 opacity-35" />

      <div className="wrap">
        <header className="mx-auto max-w-[42rem] text-center" data-reveal>
          <h2 className="t-h1">
            Kitchens across{" "}
            <span className="t-deva-display text-[1.08em] text-[var(--color-brass-2)]">
              चरोतर
            </span>
          </h2>
          <p className="t-lead mx-auto mt-5 !text-[color-mix(in_srgb,var(--color-paper)_72%,transparent)]">
            What people here say after the first jar of ghee and the first spoon of honey.
          </p>
          {REVIEWS_MODE === "demo" && (
            <p className="t-label mt-6 inline-flex items-center gap-2 text-[var(--color-brass-2)]">
              <Lotus className="h-2.5 w-2.5" />
              Sample feedback
            </p>
          )}
        </header>
      </div>

      <div className="mt-14 flex flex-col gap-6">
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </div>
    </section>
  );
}
