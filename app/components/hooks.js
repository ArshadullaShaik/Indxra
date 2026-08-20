"use client";

import { useEffect, useRef } from "react";

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useGlowCards(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const cards = ref.current.querySelectorAll("[data-glow]");
    const handleMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      e.currentTarget.style.setProperty("--mouse-x", x + "%");
      e.currentTarget.style.setProperty("--mouse-y", y + "%");
    };
    cards.forEach((card) => card.addEventListener("mousemove", handleMove));
    return () =>
      cards.forEach((card) =>
        card.removeEventListener("mousemove", handleMove)
      );
  }, []);
}

export { useReveal, useGlowCards };
