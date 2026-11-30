# Vedic Harvest — Design System

## Concept: The Pharmacopoeia
The site reads like a page from an illuminated Ayurvedic pharmacopoeia. Parchment ground, a cusped
mehrab arch framing the subject, gold hairline rules, letterspaced small caps for metadata, and the
product photographed as a specimen on a numbered plate. Every claim carries its evidence beside it.

The ornament vocabulary is not invented. It is lifted from the brand's own label: the cusped arch,
the dotted-and-floral border band, the lotus node, the Pichwai cow and calf.

## Colour
| Token | Value | Use |
|---|---|---|
| `--paper` | `#FAF5EA` | page ground |
| `--paper-2` | `#F1E7D3` | alternate section ground |
| `--paper-3` | `#E8DCC3` | inset panels |
| `--ink` | `#14301B` | headings, body |
| `--ink-2` | `#44573F` | secondary text |
| `--brass` | `#A9803A` | rules, numerals, metadata |
| `--brass-2` | `#D4AE6A` | hairlines, ornament |
| `--leaf` | `#6F8C31` | from the logo; tags, small marks |
| `--saffron` | `#E09A12` | the one hot accent, used sparingly |
| `--deep` | `#0E2213` | dark band, footer |

Sampled from the logo (`#91C11F`, `#F2AE21`, `#467B12`) and the product photography
(`#E6D9C9`, `#CEA45C`, `#4E340E`). No violet anywhere.

## Type
| Role | Family | Notes |
|---|---|---|
| Display | **Fraunces** (variable) | `opsz` auto, `SOFT 30`, `WONK 0` at display sizes |
| Text / UI | **Hanken Grotesk** | body, buttons, nav |
| Data | **JetBrains Mono** | batch, FSSAI, lab values, prices in spec tables |
| Devanagari | **Tiro Devanagari Hindi** | scoped by `unicode-range`, grace notes only |

Scale (rem, unitless line-height):
`display 4.5/1.05` · `h1 3.25/1.08` · `h2 2.25/1.15` · `h3 1.5/1.25` · `body 1.0625/1.6`
· `small .875/1.5` · `label .75/1.4 + .14em tracking, uppercase`

Rules: measure capped 62–70ch. Headings 24px+ take `-0.015em`. Uppercase labels take `0.14em`.
`tabular-nums` on every price and lab figure. Weight never under 400 below 18px.

## Motion
Compositor-only: `transform` and `opacity`. Nothing animates `width`, `height`, `top`, `left` or
`box-shadow`; card shadows live on a pseudo-element whose opacity animates.

- **Hero entrance** once on load: arch draws (`stroke-dashoffset`), then the jar rises, then the
  lines stagger up behind a mask.
- **Dealt moment** per page: the bilona sequence, pinned, advancing through four plates.
- **Hover**: linked card lifts 2px, photo scales 1.03 inside its frame, buttons step and press
  (`scale .97`), underlines draw.
- **Rules** draw in on scroll, once, 600ms.
- Durations 120–260ms for UI, 600–1400ms for entrances. Enter ease-out
  `cubic-bezier(.16,1,.3,1)`, exit faster.
- Lenis drives smooth scroll from the GSAP ticker; `lagSmoothing(0)`; disabled entirely under
  `prefers-reduced-motion`.

## Layout
Content wrap `min(1240px, 100% - 3rem)`. Equal left and right edges everywhere. One idea per
section, each one or two screens tall. Section headings top-aligned. One column at 390px, buttons
full width, 44px minimum tap targets.

## Photography rule
Only the brand's own photographs and label artwork. No stock imagery stands in for the farm, the
cows, the hives or the maker. Where a photograph does not exist, the section is built from the
label's own ornament and from type.
