"use client";

import { useRef } from "react";
import { useReveal } from "./hooks";

export default function Contact() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="container">
        <span className="section-label reveal">Section 07 — Contact</span>
        <h2 className="contact__heading reveal">
          Let&apos;s make your shop the most premium thing on the street.
        </h2>
        <div className="contact__links">
          <a
            href="mailto:indxraofficial@gmail.com"
            className="contact__link reveal reveal-delay-1"
          >
            <span className="contact__link-icon">✉</span>{" "}
            indxraofficial@gmail.com <span>→</span>
          </a>
          <a
            href="tel:+919390662902"
            className="contact__link reveal reveal-delay-2"
          >
            <span className="contact__link-icon">☎</span> +91 93906 62902{" "}
            <span>→</span>
          </a>
          <a
            href="tel:+917989053744"
            className="contact__link reveal reveal-delay-3"
          >
            <span className="contact__link-icon">☎</span> +91 79890 53744{" "}
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
