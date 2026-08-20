"use client";

import { useRef, useCallback } from "react";
import { useReveal } from "./hooks";

const values = [
  {
    title: "Owner-run",
    desc: "We work directly with founders and families.",
  },
  {
    title: "In your language",
    desc: "Handover and training in Hindi and regional languages.",
  },
  {
    title: "Built to keep",
    desc: "Documented systems you own outright.",
  },
  {
    title: "Craft first",
    desc: "Design reviewed line by line, like print.",
  },
];

export default function About() {
  const ref = useRef(null);
  useReveal(ref);

  const scrollTo = useCallback((e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container">
        <div>
          <span className="section-label reveal">Section 06 — About</span>
          <h2 className="section-heading reveal">
            A studio for the businesses that hold a street together.
          </h2>
          <p className="about__text reveal reveal-delay-1">
            INDxRA is a small, senior team of product designers and engineers
            working with Indian owner-run businesses. No account managers, no
            offshore handoffs — the people who design your product are the people
            who build it.
          </p>
          <a
            href="#contact"
            className="about__cta reveal reveal-delay-2"
            onClick={(e) => scrollTo(e, "#contact")}
          >
            Talk to the studio <span>→</span>
          </a>
        </div>

        <div className="about__values">
          {values.map((val, i) => (
            <div
              key={val.title}
              className={`value-card reveal reveal-delay-${i + 1}`}
            >
              <h3 className="value-card__title">{val.title}</h3>
              <p className="value-card__desc">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
