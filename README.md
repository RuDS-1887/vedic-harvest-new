# Vedic Harvest

Marketing and shop site for Vedic Harvest (OPC) Private Limited: A2 Desi Gir Cow Ghee and
100% Pure Tulsi Honey, made in Narsanda, Gujarat.

**Status: demo. Nothing is charged.** Orders currently hand off to WhatsApp.

---

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export, no server needed at runtime
npm start
```

Node 20+. The site builds fully static, so it deploys to Vercel, Netlify or any static host
with no configuration.

## Stack and why

| Choice | Reason |
|---|---|
| Next.js 16, App Router, TypeScript | The most widely hired React stack in India. Any agency can take this over on day one. |
| Tailwind v4 | Tokens live in `globals.css` under `@theme`. No config file to hunt for. |
| GSAP + ScrollTrigger + Lenis | The only non-trivial runtime dependency. Drives the hero entrance, the pinned bilona sequence and the smooth scroll. |
| Self-hosted fonts | No Google Fonts request, no third-party dependency, 153 KB total. |
| No CMS, no database | Two SKUs do not need one. See *Where to plug in a backend*. |

## Where everything lives

```
src/lib/products.ts     ← ALL product copy, prices, specs, FAQs source data
src/lib/commerce.ts     ← the adapter: swap this to go live
src/app/page.tsx        ← the homepage, one section per block
src/app/globals.css     ← design tokens, type scale, component classes
src/components/         ← header, footer, ornament, product plate, FAQ, motion
public/fonts            ← the four self-hosted faces
public/products         ← product photography
public/art              ← label artwork (Pichwai cow, floral band)
DESIGN.md               ← the design system
PRODUCT.md              ← the product and brand facts this site is built on
```

### To change a price or add a product
Edit `src/lib/products.ts` only. Nothing else needs touching. A new product appears in the
shop grid and the purity table automatically.

## Where to plug in a backend

`src/lib/commerce.ts` is the single seam. It exports four read functions and one
`createCheckout()`. No component imports `products.ts` directly.

1. Set `COMMERCE_MODE = "live"`.
2. Reimplement `getProducts`, `getProduct`, `getBundles`, `findVariant` against the backend.
3. Replace the body of `createCheckout()` with a Razorpay order. `COD_ENABLED` is already
   exported and read by the UI, so cash on delivery needs no structural change.

Nothing in `src/app` or `src/components` changes.

## Things a maintainer must know

**Never render a `<script>` through JSX in this app.** React 19 treats a rendered `<script>`
as a hoistable resource and moves it during hydration. The server HTML and the client tree
then disagree, React throws the whole tree away and re-renders, and every running animation
dies silently. This cost real debugging time. JSON-LD is therefore injected through the DOM
in `src/components/structured-data.tsx`. `next/script` has the same effect at every strategy.

**The motion layer waits for browser idle before touching the DOM**
(`src/components/motion-provider.tsx`). React 19 hydrates concurrently across several
scheduler tasks; a mutation landing mid-hydration causes the same tree-discard above. Do not
move that work earlier.

**Nothing is hidden behind JavaScript.** The entrance pre-state is scoped to
`@media (scripting: enabled)` and a 2.5 second failsafe adds `.motion-off` to `<html>` if the
motion layer never starts. If JS fails entirely, the page is simply visible and unanimated.

**Custom classes live in `@layer components`.** If you add a class outside a layer it will
beat every Tailwind utility, including `hidden`, and responsive classes will stop working.

**Only `transform` and `opacity` animate.** Card shadows sit on a `::after` whose opacity
animates. Keep it that way; the audience is on mid-range Android.

### Re-subsetting the Devanagari font
Tiro Devanagari Hindi is subset to the glyphs currently on the site. If you add new
Devanagari copy, re-run:

```bash
npm i -D @fontsource/tiro-devanagari-hindi
pip install fonttools brotli
python -m fontTools.subset \
  node_modules/@fontsource/tiro-devanagari-hindi/files/tiro-devanagari-hindi-devanagari-400-normal.woff2 \
  --text="<every Devanagari character used on the site>" \
  --layout-features='*' --flavor=woff2 \
  --output-file=public/fonts/tiro-deva-subset.woff2
```

## Open items for the client

1. **Lab reports are referenced but not published.** Add the PDFs and link them from the
   Purity section. This is the single highest-value addition to conversion.
2. **No photographs of the herd, the hives, the churn or the maker.** No stock imagery has
   been used in their place; those sections are built from the label artwork and typography
   instead. Real photographs would strengthen the story and method sections considerably.
3. **Honey is priced at ₹700/kg**, below the premium positioning the rest of the site argues
   for. Worth revisiting.
4. **Ghee is 1 kg only.** A 500 g pack is a likely addition; the variant model already
   supports it.
5. **Secondary poster number +91 832-0132593 is malformed** and has been left out.
6. **Health claims.** "Boosts immunity" from the poster is deliberately not used; FSSAI
   regulates it. The copy makes verifiable claims instead.
7. **Domain and payment gateway** still to be connected.
