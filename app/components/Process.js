"use client";

import { useRef } from "react";
import { useReveal } from "./hooks";

const steps = [
  {
    num: "01",
    title: "Sit in the shop",
    desc: "We watch a working day before we draw a single screen.",
  },
  {
    num: "02",
    title: "Draw the system",
    desc: "Flows, screens and edge cases, mapped to your counter.",
  },
  {
    num: "03",
    title: "Build in the open",
    desc: "Weekly builds you can open on your own phone.",
  },
  {
    num: "04",
    title: "Hand over, stay close",
    desc: "Staff training in your language, then long-term care.",
  },
];

export default function Process() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section className="process" id="process" ref={ref}>
      <div className="container">
        <span className="section-label reveal">Section 05 — Process</span>
        <h2 className="section-heading reveal">
          Slow discovery. Fast delivery.
        </h2>
        <div className="process__steps">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`process-step reveal reveal-delay-${i + 1}`}
            >
              <div className="process-step__num">{step.num}</div>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
