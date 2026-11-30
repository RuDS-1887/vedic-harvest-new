/**
 * Ornament vocabulary, taken from the Vedic Harvest label:
 * the cusped mehrab arch, the dotted-and-floral border band, the lotus node.
 * All hand-authored SVG so it stays crisp, light and drawable.
 */

/** A multifoil (scalloped) arc across the head of the arch. */
function multifoil(cx: number, cy: number, R: number, lobes: number, fromDeg = 178, toDeg = 2) {
  const pt = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return [cx + R * Math.cos(a), cy - R * Math.sin(a)] as const;
  };
  const step = (fromDeg - toDeg) / lobes;
  const r = R * Math.sin((step * Math.PI) / 360);
  let [x, y] = pt(fromDeg);
  let d = `M ${x.toFixed(1)} ${y.toFixed(1)}`;
  for (let i = 1; i <= lobes; i++) {
    [x, y] = pt(fromDeg - step * i);
    d += ` A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

const ARCH_OUTER =
  "M 40 470 L 40 262 C 40 158 108 72 200 26 C 292 72 360 158 360 262 L 360 470";
/** The same profile in objectBoundingBox units, for clipping a photograph. */
const ARCH_CLIP =
  "M 0.1 1 L 0.1 0.5574 C 0.1 0.3362 0.27 0.1532 0.5 0.0553 C 0.73 0.1532 0.9 0.3362 0.9 0.5574 L 0.9 1 Z";

/** Aspect ratio of the arch box. Give the photo wrapper this ratio. */
export const MEHRAB_RATIO = "400 / 470";

/** Render once per page; then use `clip-path: url(#mehrab-clip)`. */
export function MehrabClip() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <clipPath id="mehrab-clip" clipPathUnits="objectBoundingBox">
          <path d={ARCH_CLIP} />
        </clipPath>
      </defs>
    </svg>
  );
}
const ARCH_INNER =
  "M 62 470 L 62 268 C 62 174 122 97 200 56 C 278 97 338 174 338 268 L 338 470";

/**
 * The mehrab. `drawn` leaves the stroke dash set up so GSAP (or CSS) can
 * reveal it; the paths are normalised with pathLength so no measuring is needed.
 */
export function Mehrab({
  className = "",
  drawn = false,
  foils = 11,
}: {
  className?: string;
  /** Marks the paths for the motion layer, which measures them and draws them on. */
  drawn?: boolean;
  foils?: number;
}) {
  const cls = drawn ? "o-draw" : "";
  return (
    <svg
      viewBox="0 0 400 470"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <g
        stroke="var(--color-brass-2)"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path className={cls} d={ARCH_OUTER} />
        <path className={cls} d={ARCH_INNER} opacity="0.75" />
        <path className={cls} d={multifoil(200, 286, 112, foils)} opacity="0.6" strokeWidth="0.9" />
      </g>
      {/* finial */}
      <g className="o-fin" fill="var(--color-brass)">
        <circle cx="200" cy="18" r="3.4" />
        <path d="M200 4 L203.4 14 L200 24 L196.6 14 Z" opacity=".75" />
      </g>
    </svg>
  );
}

/** A hairline rule with a lotus node at the centre. Draws from the middle out. */
export function Rule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="o-rule h-px flex-1 origin-right bg-[var(--rule)]" />
      <svg viewBox="0 0 24 16" className="o-node h-4 w-6 shrink-0" fill="none">
        <path
          d="M12 2.5c2.6 2.2 4 4.1 4 5.5s-1.4 3.3-4 5.5c-2.6-2.2-4-4.1-4-5.5s1.4-3.3 4-5.5Z"
          fill="var(--color-brass-2)"
        />
        <circle cx="3" cy="8" r="1.2" fill="var(--color-brass)" opacity=".7" />
        <circle cx="21" cy="8" r="1.2" fill="var(--color-brass)" opacity=".7" />
      </svg>
      <span className="o-rule h-px flex-1 origin-left bg-[var(--rule)]" />
    </div>
  );
}

/** The repeating dotted-and-floret band from the label edge. Pure CSS tile. */
export function BorderBand({ className = "" }: { className?: string }) {
  return <div className={`band ${className}`} aria-hidden="true" />;
}

/** Small lotus used as a bullet and a section tick. */
export function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path
        d="M8 2.5c2.1 2 3.2 3.6 3.2 5s-1.1 3-3.2 5c-2.1-2-3.2-3.6-3.2-5s1.1-3 3.2-5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** An eyebrow: devanagari numeral, rule, latin label. */
export function Eyebrow({
  index,
  children,
  className = "",
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-3 text-[var(--color-brass)] ${className}`}>
      {index && <span className="t-deva text-[1.05rem] leading-none">{index}</span>}
      <span className="h-px w-8 bg-[var(--rule)]" aria-hidden="true" />
      <span className="t-label">{children}</span>
    </p>
  );
}
