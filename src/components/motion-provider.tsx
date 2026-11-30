"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * All page motion. Two rules this file must keep:
 *
 *  1. Nothing starts until after hydration has settled. Lenis writes a class
 *     onto <html>; doing that mid-hydration makes React throw the tree away and
 *     the animation ends up running on detached nodes.
 *  2. The motion layer may fail without taking the content with it. The CSS
 *     pre-state only applies while <html> has `js` and not `motion-off`, and the
 *     failsafe below sets `motion-off` if the timeline has not started in time.
 *
 * One rAF loop: GSAP's ticker drives Lenis, Lenis drives ScrollTrigger.
 * Only transform and opacity animate.
 */
export default function MotionProvider() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ctx: gsap.Context | null = null;
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    let started = false;

    /** If anything below goes wrong or never runs, show the page unanimated. */
    const failsafe = window.setTimeout(() => {
      if (!started) root.classList.add("motion-off");
    }, 2500);

    const start = () => {
      started = true;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        /* ---------- hero entrance, once ---------- */
        document.querySelectorAll<HTMLElement>("[data-enter]").forEach((scope) => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          // Measure each path so the dash maths works at any scale.
          const arcs = Array.from(scope.querySelectorAll<SVGPathElement>(".o-draw"));
          if (arcs.length && !reduced) {
            arcs.forEach((path) => {
              const len = path.getTotalLength();
              gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
            });
            tl.to(
              arcs,
              {
                strokeDashoffset: 0,
                duration: 1.5,
                stagger: 0.12,
                ease: "power2.inOut",
                onComplete: () => gsap.set(arcs, { clearProps: "strokeDasharray,strokeDashoffset" }),
              },
              0,
            );
          }

          const fin = scope.querySelectorAll(".o-fin");
          if (fin.length)
            tl.fromTo(
              fin,
              { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" },
              { opacity: 1, scale: 1, duration: 0.5 },
              reduced ? 0 : 0.95,
            );

          const subject = scope.querySelector<HTMLElement>("[data-hero-subject]");
          if (subject)
            tl.fromTo(
              subject,
              { opacity: 0, y: reduced ? 0 : 34, scale: reduced ? 1 : 0.97 },
              { opacity: 1, y: 0, scale: 1, duration: reduced ? 0.3 : 1.3 },
              reduced ? 0 : 0.15,
            );

          const lines = scope.querySelectorAll<HTMLElement>(".mask-line > span");
          if (lines.length)
            // `y: 0` matters: GSAP parses the CSS pre-state translate into a px
            // baseline, so tweening yPercent alone would land back on it.
            tl.fromTo(
              lines,
              { yPercent: reduced ? 0 : 105, y: 0 },
              { yPercent: 0, y: 0, duration: reduced ? 0.3 : 0.95, stagger: reduced ? 0 : 0.075 },
              reduced ? 0 : 0.22,
            );

          const rises = scope.querySelectorAll<HTMLElement>(".rise");
          if (rises.length)
            tl.fromTo(
              rises,
              { opacity: 0, y: reduced ? 0 : 18 },
              { opacity: 1, y: 0, duration: reduced ? 0.3 : 0.8, stagger: reduced ? 0 : 0.07 },
              reduced ? 0 : 0.45,
            );
        });

        if (reduced) return;

        /* ---------- hairline rules draw in, once ---------- */
        ScrollTrigger.batch(".o-rule", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, { scaleX: 0, duration: 0.75, stagger: 0.06, ease: "power2.out" }),
        });
        ScrollTrigger.batch(".o-node", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, { opacity: 0, scale: 0.4, duration: 0.5, ease: "back.out(2)" }),
        });

        /* ---------- generic reveal, once ---------- */
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 86%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, { opacity: 0, y: 22, duration: 0.8, stagger: 0.08, ease: "power3.out" }),
        });

        /* ---------- the dealt moment: the bilona sequence, pinned ---------- */
        const seq = document.querySelector<HTMLElement>("[data-sequence]");
        if (seq && window.matchMedia("(min-width: 1024px)").matches) {
          const plates = gsap.utils.toArray<HTMLElement>("[data-plate]", seq);
          const marks = gsap.utils.toArray<HTMLElement>("[data-step-mark]", seq);
          if (plates.length > 1) {
            gsap.set(plates.slice(1), { opacity: 0, yPercent: 6 });
            if (marks[0]) marks[0].dataset.active = "true";
            const span = () => plates.length * 480;
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: seq,
                start: "top top",
                end: () => "+=" + span(),
                pin: true,
                scrub: 0.6,
                anticipatePin: 1,
                onUpdate: (self) => {
                  const i = Math.min(
                    plates.length - 1,
                    Math.round(self.progress * (plates.length - 1)),
                  );
                  marks.forEach((m, j) => (m.dataset.active = j === i ? "true" : "false"));
                },
              },
            });
            plates.forEach((plate, i) => {
              if (i === 0) return;
              tl.to(plates[i - 1], { opacity: 0, yPercent: -6, duration: 1, ease: "none" }, i - 1)
                .to(plate, { opacity: 1, yPercent: 0, duration: 1, ease: "none" }, i - 1);
            });
          }
        }

        /* ---------- header condenses past the hero ---------- */
        const header = document.querySelector<HTMLElement>("[data-header]");
        if (header)
          ScrollTrigger.create({
            start: 0,
            end: 99999,
            onUpdate: (self) => {
              header.dataset.stuck = self.scroll() > 80 ? "true" : "false";
            },
          });
      });

      /* ---------- smooth scroll, last ---------- */
      if (!reduced) {
        lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        tick = (t: number) => lenis?.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    };

    /* Wait for the browser to go idle before touching the DOM.
       React 19 hydrates concurrently across several scheduler tasks, and a
       mutation landing mid-hydration makes React discard and re-render the
       whole tree, which kills every animation that was already running.
       Idle is reliably after that work; the timeout keeps it from starving. */
    let idleId: number | undefined;
    let timerId: number | undefined;
    const ric = (window as Window &
      typeof globalThis & {
        requestIdleCallback?: (cb: IdleRequestCallback, o?: IdleRequestOptions) => number;
        cancelIdleCallback?: (h: number) => void;
      }).requestIdleCallback;

    if (typeof ric === "function") idleId = ric(() => start(), { timeout: 600 });
    else timerId = window.setTimeout(start, 180);

    return () => {
      clearTimeout(failsafe);
      if (timerId) clearTimeout(timerId);
      if (idleId !== undefined) {
        const cic = (window as Window & typeof globalThis & { cancelIdleCallback?: (h: number) => void })
          .cancelIdleCallback;
        cic?.(idleId);
      }
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      ctx?.revert();
    };
  }, []);

  return null;
}
