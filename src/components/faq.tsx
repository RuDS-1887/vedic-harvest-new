"use client";

import { useState } from "react";

const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "How do I know the ghee is really A2 and really bilona?",
    a: "Two things you can check yourself. Bilona ghee sets grainy and uneven in a cool kitchen rather than smooth, and the aroma reaches you before the jar does. Beyond that, ask us for the batch record. Every jar carries a batch number and we will tell you the date it was churned and the herd it came from.",
  },
  {
    q: "Why is crystallised honey a good sign?",
    a: "Pure honey granulates over time because glucose comes out of solution. Syrup-adulterated honey often stays glassy and liquid for years. If ours sets, stand the jar in warm water to loosen it. Never boil it, because heat is what costs raw honey its enzymes.",
  },
  {
    q: "Where is it made?",
    a: "In Narsanda, in the Charotar belt of Gujarat, between Nadiad and Anand. The same milk country that built India's cooperative dairy movement.",
  },
  {
    q: "Which areas do you deliver to?",
    a: "Nadiad, Anand, V. V. Nagar and Vadodara, free of charge. We are starting local on purpose. If you are elsewhere in Gujarat, message us and we will tell you what is possible.",
  },
  {
    q: "Can I pay cash on delivery?",
    a: "Yes. Place the order on WhatsApp or by phone and pay when it reaches you. Online payment is coming shortly.",
  },
  {
    q: "How long does it keep?",
    a: "Honey is best before eighteen months from the date on the jar. Ghee keeps well beyond that in a cool, dry cupboard. Neither needs refrigeration. Use a dry spoon in the ghee, because water is the only thing that will spoil it.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-[var(--rule)]">
      {QUESTIONS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-[var(--rule)]">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left"
              >
                <span className="t-h3 transition-colors duration-150 group-hover:text-[var(--color-brass)]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1.5 shrink-0 text-[var(--color-brass)] transition-transform duration-300 ease-[var(--ease-out-soft)]"
                  style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                    <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`faq-${i}`}
              className="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-soft)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden" style={{ minHeight: 0 }}>
                <p className="t-body pr-10 pb-6 text-[var(--color-ink-2)]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
