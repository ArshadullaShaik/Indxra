"use client";

import { useRef } from "react";
import { useReveal, useGlowCards } from "./hooks";

const solutions = [
  {
    num: "01",
    title: "Website development",
    desc: "Editorial, fast, bilingual-ready sites that make a local name feel national.",
  },
  {
    num: "02",
    title: "Mobile app development",
    desc: "Ordering, booking and loyalty in one app your regulars actually keep.",
  },
  {
    num: "03",
    title: "Business software",
    desc: "Inventory, billing, records and staff — one system built around your counter.",
  },
  {
    num: "04",
    title: "Automation systems",
    desc: "Reminders, follow-ups, invoices and reports that run without anyone remembering.",
  },
];

export default function Solutions() {
  const ref = useRef(null);
  useReveal(ref);
  useGlowCards(ref);

  return (
    <section className="solutions" id="solutions" ref={ref}>
      <div className="container">
        <span className="section-label reveal">Section 03 — Solutions</span>
        <h2 className="section-heading reveal">
          Four builds. Assembled around how your business already works.
        </h2>
        <div className="solutions__grid">
          {solutions.map((sol, i) => (
            <div
              key={sol.num}
              className={`solution-card reveal reveal-delay-${i + 1}`}
              data-glow=""
            >
              <span className="solution-card__number">{sol.num}</span>
              <h3 className="solution-card__title">{sol.title}</h3>
              <p className="solution-card__desc">{sol.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
