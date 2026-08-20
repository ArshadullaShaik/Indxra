"use client";

import { useRef } from "react";
import { useReveal } from "./hooks";

export default function Premise() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section className="premise" id="premise" ref={ref}>
      <div className="container">
        <span className="section-label reveal">Section 01 — The premise</span>
        <h2 className="premise__heading reveal">
          Why should only large companies have access to premium digital
          experiences?
        </h2>
        <p className="premise__sub reveal reveal-delay-1">
          The bakery on the corner deserves the same craft as a listed brand. We
          build that craft — on the scale of a single shop.
        </p>
      </div>
    </section>
  );
}
