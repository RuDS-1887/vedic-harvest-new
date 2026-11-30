import Image from "next/image";
import Link from "next/link";
import { Mehrab, MehrabClip, Rule, BorderBand, Eyebrow, Lotus } from "@/components/ornament";
import ProductPlate from "@/components/product-plate";
import Faq from "@/components/faq";
import { getProducts, getBundles, formatINR } from "@/lib/commerce";
import { BUSINESS, DELIVERY_CITIES } from "@/lib/products";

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
  const products = getProducts();
  const bundles = getBundles();
  const ghee = products[0];
  const honey = products[1];

  return (
    <>
      {/* ========================= HERO ========================= */}
      <section data-enter className="relative overflow-hidden bg-[var(--color-paper)]">
        <div className="wrap grid items-center gap-10 pt-10 pb-16 md:min-h-[calc(100svh-5.5rem)] md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:pt-0 md:pb-0">
          {/* words */}
          <div className="order-2 md:order-1">
            <div className="rise">
              <Eyebrow index="०१">Narsanda, Gujarat</Eyebrow>
            </div>

            <h1 className="t-display mt-6">
              <span className="mask-line">
                <span>Ghee churned</span>
              </span>
              <span className="mask-line">
                <span>the long way.</span>
              </span>
              <span className="mask-line text-[var(--color-brass)]">
                <span>Honey never heated.</span>
              </span>
            </h1>

            <p className="t-lead rise mt-7">
              Bilona A2 Gir cow ghee and raw Tulsi honey, made in small batches and delivered free
              across the Charotar belt.
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3">
              <Link href="#products" className="btn">
                See both jars
              </Link>
              <Link href="#method" className="btn btn--ghost">
                How it is made
              </Link>
            </div>

            <dl className="rise mt-12 grid max-w-[30rem] grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--rule)] pt-7">
              <div>
                <dt className="t-label text-[var(--color-brass)]">Milk per jar</dt>
                <dd className="t-h3 num mt-1.5">≈ 30 litres</dd>
              </div>
              <div>
                <dt className="t-label text-[var(--color-brass)]">Honey testing</dt>
                <dd className="t-h3 mt-1.5">Every batch</dd>
              </div>
            </dl>
          </div>

          {/* subject: the jar seen through the mehrab */}
          <div className="order-1 md:order-2">
            <MehrabClip />
            <div className="relative mx-auto aspect-[400/470] w-full max-w-[27rem]">
              <div
                data-hero-subject
                className="absolute inset-0 [clip-path:url(#mehrab-clip)]"
              >
                <Image
                  src={ghee.image}
                  alt={ghee.alt}
                  fill
                  priority
                  sizes="(max-width: 900px) 86vw, 34vw"
                  className="object-cover object-[center_42%]"
                />
              </div>
              <Mehrab drawn className="absolute inset-0 h-full w-full" />
            </div>
            {/* the arch stands on a line rather than ending in mid-air */}
            <div className="mx-auto w-[80%] max-w-[21.6rem]">
              <span className="o-rule block h-px w-full origin-center bg-[var(--color-brass)] opacity-70" />
              <BorderBand className="mt-2.5 opacity-55" />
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
            <Eyebrow index="०२" className="justify-center">
              The Collection
            </Eyebrow>
            <h2 className="t-h1 mt-5">Two jars. Both made the slow way.</h2>
            <p className="t-lead mx-auto mt-4">
              We are starting with the two things worth getting right first, and the two most
              adulterated foods on an Indian shelf.
            </p>
          </header>

          <Rule className="mx-auto mt-10 max-w-[28rem]" />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <ProductPlate product={ghee} plate="PLATE 01" />
            <ProductPlate product={honey} plate="PLATE 02" />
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
            <Eyebrow index="०३" className="!text-[var(--color-brass-2)]">
              The Method
            </Eyebrow>
            <h2 className="t-h1 mt-5">
              Bilona, <span className="t-deva">बिलोना</span>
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
                  className="t-deva pointer-events-none select-none text-[clamp(5rem,14vw,11rem)] leading-[0.8] text-[color-mix(in_srgb,var(--color-brass)_26%,transparent)]"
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
            <Eyebrow index="०४">Why It Matters</Eyebrow>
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
            <Eyebrow index="०५">Purity</Eyebrow>
            <h2 className="t-h1 mt-5">Every claim on the jar, with the evidence beside it.</h2>
            <p className="t-lead mt-4">
              Anyone can print the word pure. These are the numbers you can check, and the ones we
              will show you per batch if you ask.
            </p>
          </header>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {[ghee, honey].map((p) => (
              <div key={p.slug} className="plate p-7 md:p-9" data-reveal>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="t-h3">{p.name}</h3>
                  <span className="t-deva text-[var(--color-brass)]">{p.devanagari}</span>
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
                <span className="t-deva">गिर गाय</span>
              </figcaption>
              <BorderBand className="mt-4 opacity-70" />
            </figure>
          </div>

          <div data-reveal>
            <Eyebrow index="०६">Our Story</Eyebrow>
            <h2 className="t-h1 mt-5">Made in the milk country that taught India to cooperate.</h2>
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
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--rule)] pt-7">
              <div>
                <dt className="t-label text-[var(--color-brass)]">Made in</dt>
                <dd className="t-h3 mt-1.5">Narsanda, Gujarat</dd>
              </div>
              <div>
                <dt className="t-label text-[var(--color-brass)]">Delivering to</dt>
                <dd className="t-h3 mt-1.5">{DELIVERY_CITIES.length} towns</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ========================= COMBOS ========================= */}
      <section className="section bg-[var(--color-paper-2)]">
        <div className="wrap">
          <header className="max-w-[42rem]" data-reveal>
            <Eyebrow index="०७">Together</Eyebrow>
            <h2 className="t-h1 mt-5">Both jars, for less than both jars.</h2>
          </header>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {bundles.map((b) => (
              <div key={b.id} className="plate flex flex-col p-7 md:p-9" data-reveal>
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="t-deva text-[1.05rem] leading-none text-[var(--color-brass)]">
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
            <Eyebrow index="०८">Questions</Eyebrow>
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
          <p className="t-deva text-[1.15rem] text-[var(--color-brass-2)]">शुद्धता में निहित</p>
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
