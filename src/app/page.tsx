import Image from "next/image";
import Link from "next/link";
import { Rule, BorderBand, Lotus } from "@/components/ornament";
import ProductPlate from "@/components/product-plate";
import Faq from "@/components/faq";
import { getProducts, getBundles, formatINR } from "@/lib/commerce";
import { BUSINESS, DELIVERY_CITIES } from "@/lib/products";

/** A four-petal rosette with a saffron bead at the centre; the floret
 *  that bookends the hero eyebrow line.  Drawn by hand so it stays
 *  crisp at any size and inherits the brass colour from the parent. */
function HeroFloret() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      className="shrink-0 text-[var(--color-brass)]"
    >
      <g transform="translate(12 12)" fill="currentColor">
        {[0, 90, 180, 270].map((deg) => (
          <path
            key={deg}
            transform={`rotate(${deg})`}
            d="M0 -9.5 C 3.1 -6.4 4.6 -4.3 4.6 -1.8 C 4.6 .7 3.1 2.8 0 6 C -3.1 2.8 -4.6 .7 -4.6 -1.8 C -4.6 -4.3 -3.1 -6.4 0 -9.5 Z"
          />
        ))}
        <circle r="1.55" fill="var(--color-saffron)" />
      </g>
    </svg>
  );
}

const GUARANTEES = [
  { k: "Lab tested", v: "Every honey batch" },
  { k: "FSSAI licensed", v: BUSINESS.fssai },
  { k: "No additives", v: "Nothing but the thing itself" },
  { k: "Free delivery", v: "Across the Charotar belt" },
];

const STEPS = [
  {
    n: "०१",
    i: "01",
    title: "The milk is set, not skimmed",
    body: "Whole milk from our Gir herd is cultured overnight into curd. Nothing is separated and nothing is skimmed. This first step is the one a separator skips, and it is the one that decides the aroma.",
    stat: ["Starts as", "Whole Gir milk"],
  },
  {
    n: "०२",
    i: "02",
    title: "The curd is churned, not spun",
    body: "The set curd is churned by hand until butter gathers at the top and the buttermilk is drawn off beneath it. Slow, cold, and stubbornly inefficient. It is called bilona because of the churn, not because of the marketing.",
    stat: ["Yield", "≈ 30 litres per jar"],
  },
  {
    n: "०३",
    i: "03",
    title: "The butter is simmered low",
    body: "The butter goes on slow heat for hours. The water leaves, the milk solids sink and brown, and the fat turns clear and gold. Rushed heat makes a flat ghee. There is no shortcut that tastes the same.",
    stat: ["Heat", "Low, several hours"],
  },
  {
    n: "०४",
    i: "04",
    title: "It is poured warm into glass",
    body: "Strained and poured the same day into glass, never plastic, and labelled with its batch. From there it cools into the uneven grain that tells you it was never a commercial spread.",
    stat: ["Packed in", "Glass, same day"],
  },
];

export default function Home() {
  // The catalogue is the only source of truth (src/lib/products.ts).
  // Everything on this page scales as the catalogue grows past the
  // MVP of two jars.
  const products = getProducts();
  const bundles = getBundles();
  // Named refs for the Why / Story sections while the line-up is small.
  const ghee = products.find((p) => p.slug.includes("ghee")) ?? products[0];
  const honey = products.find((p) => p.slug.includes("honey")) ?? products[1];

  return (
    <>
      {/* ========================= HERO ========================= */}
      {/* The courtyard scene carries the whole composition — painted
          mehrab, stone table, both jars, Pichwai vine. It is shown at
          its true 1759×894 ratio on desktop so nothing is ever cropped,
          and the words sit on the empty plaster at the left. */}
      <section data-enter className="hero">
        <div className="hero__frame">
          <Image
            src="/hero/courtyard-jars.png"
            alt="Vedic Harvest A2 Desi Cow Ghee and Tulsi Honey on a stone ledge in a sunlit courtyard"
            width={1759}
            height={894}
            priority
            sizes="100vw"
            className="hero__img"
          />

          <div className="hero__content">
            <div className="hero__col">
              <p className="hero-eyebrow rise">
                <HeroFloret />
                <span>Traditional</span>
                <span className="hero-eyebrow__sep" aria-hidden="true">·</span>
                <span>Traceable</span>
                <span className="hero-eyebrow__sep" aria-hidden="true">·</span>
                <span>Clean</span>
                <HeroFloret />
              </p>

              <h1 className="hero-title">
                <span className="mask-line">
                  <span>Indian goodness,</span>
                </span>
                <span className="mask-line hero-title__accent">
                  <span>the traditional way.</span>
                </span>
              </h1>

              <p className="hero-sub rise">
                Pure, small-batch essentials from trusted Indian sources,
                made the way our traditions intended.
              </p>

              <div className="hero-cta rise">
                <Link href="#products" className="btn btn--hero">
                  Explore Products
                  <svg
                    viewBox="0 0 17 10"
                    width="17"
                    height="10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5 H15 M11 1 L15 5 L11 9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <Link href="#method" className="btn btn--ghost btn--hero">
                  Our Method
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* guarantee band */}
      <div className="border-y border-[var(--rule)] bg-[var(--color-paper-2)]">
        <ul className="wrap grid grid-cols-2 gap-x-8 gap-y-6 py-7 lg:grid-cols-4">
          {GUARANTEES.map((g) => (
            <li key={g.k}>
              <p className="t-label flex items-center gap-1.5 text-[var(--color-leaf)]">
                <Lotus className="h-2.5 w-2.5" />
                {g.k}
              </p>
              <p className="t-data mt-1.5 text-[var(--color-ink-2)]">{g.v}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* ========================= PRODUCTS ========================= */}
      <section id="products" className="section">
        <div className="wrap">
          <header className="mx-auto max-w-[46rem] text-center" data-reveal>
            <h2 className="t-h1 mt-5">The jars. Made the slow way.</h2>
            <p className="t-lead mx-auto mt-4">
              We are starting with the things worth getting right first — the two most adulterated
              foods on an Indian shelf. More harvests, in time.
            </p>
          </header>

          <Rule className="mx-auto mt-10 max-w-[28rem]" />

          <div
            className="mt-14 grid gap-8"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}
          >
            {products.map((p, i) => (
              <ProductPlate
                key={p.slug}
                product={p}
                plate={`PLATE ${String(i + 1).padStart(2, "0")}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================= THE METHOD (dealt moment) ========================= */}
      <section
        id="method"
        data-sequence
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--color-deep)] py-20 text-[var(--color-paper)]"
      >
        <BorderBand className="absolute inset-x-0 top-0 opacity-35" />
        <div className="wrap grid w-full gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
          <div>
            <h2 className="t-h1 mt-5">
              Bilona, <span className="t-deva-display text-[1.1em]">बिलोना</span>
            </h2>
            <p className="t-body mt-4 text-[0.98rem] text-[color-mix(in_srgb,var(--color-paper)_68%,transparent)]">
              Four steps, most of a day, and about thirty litres of milk. This is the part a
              separator skips.
            </p>

            <ol className="mt-10 hidden space-y-3 lg:block">
              {STEPS.map((s) => (
                <li
                  key={s.i}
                  data-step-mark
                  data-active="false"
                  className="t-data flex items-center gap-3 text-[color-mix(in_srgb,var(--color-paper)_45%,transparent)] transition-colors duration-300 data-[active=true]:text-[var(--color-brass-2)]"
                >
                  <span className="t-deva text-[0.95rem]">{s.n}</span>
                  <span className="h-px w-5 bg-current opacity-60" aria-hidden="true" />
                  <span>{s.title}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative lg:min-h-[26rem]">
            {STEPS.map((s, i) => (
              <article
                key={s.i}
                data-plate
                className={`${i === 0 ? "relative" : "relative mt-12 lg:absolute lg:inset-0 lg:mt-0"} flex flex-col justify-center`}
              >
                <span
                  aria-hidden="true"
                  className="t-deva-display pointer-events-none select-none text-[clamp(5rem,14vw,11rem)] leading-[0.8] text-[color-mix(in_srgb,var(--color-brass)_26%,transparent)]"
                >
                  {s.n}
                </span>
                <h3 className="t-h2 mt-4 max-w-[18ch]">{s.title}</h3>
                <p className="t-body mt-5 max-w-[46ch] text-[color-mix(in_srgb,var(--color-paper)_76%,transparent)]">
                  {s.body}
                </p>
                <div className="mt-8 flex items-baseline gap-4 border-t border-[color-mix(in_srgb,var(--color-brass)_35%,transparent)] pt-5">
                  <span className="t-label text-[var(--color-brass-2)]">{s.stat[0]}</span>
                  <span className="t-data text-[var(--color-paper)]">{s.stat[1]}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= WHY IT MATTERS ========================= */}
      <section id="why" className="section bg-[var(--color-paper)]">
        <div className="wrap">
          <header className="max-w-[46rem]" data-reveal>
            <h2 className="t-h1 mt-5">
              What you are actually buying, and what most people are sold instead.
            </h2>
          </header>

          <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <h3 className="t-label mb-6 text-[var(--color-brass)]">On the ghee</h3>
              <div className="space-y-9">
                {ghee.why.map((w) => (
                  <div key={w.heading} data-reveal className="border-t border-[var(--rule)] pt-5">
                    <h4 className="t-h3">{w.heading}</h4>
                    <p className="t-body mt-2.5 text-[0.98rem] text-[var(--color-ink-2)]">{w.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="t-label mb-6 text-[var(--color-brass)]">On the honey</h3>
              <div className="space-y-9">
                {honey.why.map((w) => (
                  <div key={w.heading} data-reveal className="border-t border-[var(--rule)] pt-5">
                    <h4 className="t-h3">{w.heading}</h4>
                    <p className="t-body mt-2.5 text-[0.98rem] text-[var(--color-ink-2)]">{w.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= PROOF ========================= */}
      <section id="proof" className="section bg-[var(--color-paper-2)]">
        <div className="wrap">
          <header className="max-w-[44rem]" data-reveal>
            <h2 className="t-h1 mt-5">Every claim on the jar, with the evidence beside it.</h2>
            <p className="t-lead mt-4">
              Anyone can print the word pure. These are the numbers you can check, and the ones we
              will show you per batch if you ask.
            </p>
          </header>

          <div
            className="mt-14 grid gap-8"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}
          >
            {products.map((p) => (
              <div key={p.slug} className="plate p-7 md:p-9" data-reveal>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="t-h3">{p.name}</h3>
                  <span className="t-deva-display text-[1.3rem] text-[var(--color-brass)]">{p.devanagari}</span>
                </div>
                <dl className="mt-6 space-y-2.5">
                  {p.specs.map((s) => (
                    <div key={s.label} className="leader text-[0.9rem] text-[var(--color-ink-2)]">
                      <span>{s.label}</span>
                      <i aria-hidden="true" />
                      <span className="t-data text-[var(--color-ink)]">{s.value}</span>
                    </div>
                  ))}
                </dl>
                <ul className="mt-7 space-y-2 border-t border-[var(--rule)] pt-5">
                  {p.care.map((c) => (
                    <li key={c} className="t-small flex gap-2.5 text-[var(--color-ink-2)]">
                      <Lotus className="mt-1.5 h-2.5 w-2.5 shrink-0 text-[var(--color-brass-2)]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= STORY ========================= */}
      <section id="story" className="section bg-[var(--color-paper)]">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div data-reveal>
            <figure className="plate p-4 md:p-5">
              <BorderBand className="opacity-70" />
              <div className="framed mt-4 border border-[var(--rule)]">
                <Image
                  src="/art/cow-calf.webp"
                  alt="The Pichwai-style cow and calf painted on the Vedic Harvest ghee label"
                  width={820}
                  height={366}
                  sizes="(max-width: 900px) 92vw, 42vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="t-data mt-4 flex items-center justify-between text-[var(--color-brass)]">
                <span>From the ghee label</span>
                <span className="t-deva-display text-[1.3rem]">गिर गाय</span>
              </figcaption>
              <BorderBand className="mt-4 opacity-70" />
            </figure>
          </div>

          <div data-reveal>
            <p className="t-guj-calli text-[1.5rem] leading-none text-[var(--color-brass)]">
              નરસંડા, ગુજરાત
            </p>
            <h2 className="t-h1 mt-3">Made in the milk country that taught India to cooperate.</h2>
            <div className="t-body mt-6 space-y-4 text-[var(--color-ink-2)]">
              <p>
                Narsanda sits in the Charotar belt, the stretch of Gujarat between Nadiad and Anand
                that built the country&rsquo;s dairy cooperative movement. Milk is not a sideline
                here. It is the reason the district exists in the shape it does.
              </p>
              <p>
                We started Vedic Harvest because the ghee being sold as traditional had stopped
                being traditional, and because a national study had already shown most honey on the
                shelf was cut with syrup. Both problems have the same answer, and it is not a
                louder label. It is a slower method and a published number.
              </p>
              <p>
                So we kept the herd small, kept the churn, kept the testing, and started by selling
                to the four towns we can drive to.
              </p>
            </div>          </div>
        </div>
      </section>

      {/* ========================= COMBOS ========================= */}
      <section className="section bg-[var(--color-paper-2)]">
        <div className="wrap">
          <header className="max-w-[42rem]" data-reveal>
            <h2 className="t-h1 mt-5">Together, for less.</h2>
          </header>

          <div
            className="mt-12 grid gap-8"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}
          >
            {bundles.map((b) => (
              <div key={b.id} className="plate flex flex-col p-7 md:p-9" data-reveal>
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="t-deva-display text-[1.35rem] leading-none text-[var(--color-brass)]">
                      {b.devanagari}
                    </p>
                    <h3 className="t-h2 mt-2">{b.name}</h3>
                  </div>
                  <span className="t-label shrink-0 bg-[var(--color-leaf)] px-2.5 py-1.5 text-[var(--color-paper)]">
                    Save {formatINR(b.saving)}
                  </span>
                </div>

                <p className="t-body mt-4 text-[0.98rem] text-[var(--color-ink-2)]">{b.note}</p>

                <ul className="mt-6 space-y-2">
                  {b.items.map((item) => (
                    <li key={item} className="leader t-small text-[var(--color-ink-2)]">
                      <span className="flex items-center gap-2">
                        <Lotus className="h-2.5 w-2.5 text-[var(--color-brass-2)]" />
                        {item}
                      </span>
                      <i aria-hidden="true" />
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-[var(--rule)] pt-6">
                  <span className="t-h2 num leading-none">{formatINR(b.price)}</span>
                  <a
                    className="btn btn--brass"
                    href={`https://wa.me/919909460531?text=${encodeURIComponent(
                      `Hello Vedic Harvest, I would like to order the ${b.name} (${b.items.join(" + ")}) at ${formatINR(b.price)}.`,
                    )}`}
                    target="_blank"
                    rel="noopener"
                  >
                    Order this set
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= QUESTIONS ========================= */}
      <section id="questions" className="section bg-[var(--color-paper)]">
        <div className="wrap grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-20">
          <header data-reveal>
            <h2 className="t-h1 mt-5">Ask the awkward ones.</h2>
            <p className="t-body mt-4 text-[var(--color-ink-2)]">
              If the answer is not here, call us. Someone who actually makes it will pick up.
            </p>
            <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn--ghost mt-6">
              {BUSINESS.phone}
            </a>
          </header>
          <div data-reveal>
            <Faq />
          </div>
        </div>
      </section>

      {/* ========================= CLOSE ========================= */}
      <section className="relative overflow-hidden bg-[var(--color-deep)] py-20 text-center text-[var(--color-paper)] md:py-24">
        <BorderBand className="absolute inset-x-0 top-0 opacity-35" />
        <div className="wrap">
          <p className="t-deva-calli text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-[var(--color-brass-2)]">
            शुद्धता में निहित
          </p>
          <h2 className="t-h1 mx-auto mt-5 max-w-[20ch]">{BUSINESS.tagline}</h2>
          <Rule className="mx-auto mt-8 max-w-[22rem] opacity-60" />
          <p className="t-lead mx-auto mt-8 !text-[color-mix(in_srgb,var(--color-paper)_72%,transparent)]">
            Free delivery in {DELIVERY_CITIES.join(", ")}. Cash on delivery accepted.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="#products" className="btn btn--brass">
              Order a jar
            </Link>
            <a href={`tel:${BUSINESS.phoneHref}`} className="btn btn--ghost !border-[var(--color-brass)] !text-[var(--color-paper)]">
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
