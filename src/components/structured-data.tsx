"use client";

import { useEffect } from "react";

/**
 * Adds JSON-LD to <head> through the DOM.
 *
 * WHY NOT RENDER A <script> IN JSX: React 19 treats a rendered <script> as a
 * hoistable resource and moves it during hydration, which makes the hydrated
 * tree disagree with the server HTML. React then throws the whole tree away and
 * re-renders, which silently kills every running animation. next/script has the
 * same effect here at any strategy. Appending the node ourselves avoids
 * reconciliation entirely. Search engines execute JS, so the data is still read.
 */
export default function StructuredData({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data);
  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = json;
    document.head.appendChild(el);
    return () => {
      el.remove();
    };
  }, [json]);
  return null;
}
