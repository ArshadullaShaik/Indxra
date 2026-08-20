"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const headline = "Empowering India's local businesses through digital innovation.";
  const floatsRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  // Typing effect
  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayText(headline.slice(0, i));
        if (i >= headline.length) {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 2000);
        }
      }, 35);
      return () => clearInterval(interval);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  // Parallax effect
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 1025) return;

    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const animate = () => {
      currentRef.current.x += (mouseRef.current.x - currentRef.current.x) * 0.06;
      currentRef.current.y += (mouseRef.current.y - currentRef.current.y) * 0.06;

      if (floatsRef.current) {
        const cards = floatsRef.current.querySelectorAll("[data-parallax]");
        cards.forEach((card) => {
          const speed = parseFloat(card.dataset.parallax) * 100;
          const x = currentRef.current.x * speed;
          const y = currentRef.current.y * speed;
          const baseRotation = parseFloat(card.dataset.rotation) || 0;
          card.style.transform = `translate(${x}px, ${y}px) rotate(${baseRotation + currentRef.current.x}deg)`;
        });
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMouseMove);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollTo = useCallback((e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="container hero__content">
        <p className="hero__eyebrow reveal">
          INDxRA — Digital studio for Indian businesses
        </p>
        <h1 className="hero__title">
          {displayText}
          {showCursor && <span className="cursor" />}
        </h1>
        <p className="hero__subtitle reveal reveal-delay-1">
          From websites and mobile applications to complete business automation,
          we build digital experiences designed specifically for Indian
          businesses.
        </p>
        <div className="hero__actions reveal reveal-delay-2">
          <a href="#contact" className="btn-primary" onClick={(e) => scrollTo(e, "#contact")}>
            Start a project <span>→</span>
          </a>
          <a href="#work" className="btn-secondary" onClick={(e) => scrollTo(e, "#work")}>
            See the product <span>→</span>
          </a>
        </div>
      </div>

      <div className="hero__floats" ref={floatsRef}>
        <div
          className="float-card float-card--1"
          data-parallax="0.03"
          data-rotation="-2"
        >
          <div className="float-card__title">
            <span className="float-card__dot float-card__dot--green" />
            Table for two
          </div>
          <div>Confirmed</div>
        </div>
        <div
          className="float-card float-card--2"
          data-parallax="0.05"
          data-rotation="3"
        >
          <div className="float-card__title">
            <span className="float-card__dot float-card__dot--amber" />
            Storefront
          </div>
          <div>Online since 9 AM</div>
        </div>
        <div
          className="float-card float-card--3"
          data-parallax="0.02"
          data-rotation="-1"
        >
          <div className="float-card__title">
            <span className="float-card__dot float-card__dot--blue" />
            Inventory
          </div>
          <div>12 items low stock</div>
        </div>
      </div>

      <div className="hero__glow" />
    </section>
  );
}
