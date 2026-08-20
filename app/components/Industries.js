"use client";

import { useRef } from "react";
import { useReveal, useGlowCards } from "./hooks";

const industries = [
  {
    icon: "🍽️",
    name: "Restaurants",
    before: "Paper menus, missed calls",
    after: "Menu, tables, orders, repeat guests",
  },
  {
    icon: "🏥",
    name: "Clinics",
    before: "Register books, walk-in queues",
    after: "Slots, records, reminders, billing",
  },
  {
    icon: "💇",
    name: "Salons",
    before: "Chair rush, phone bookings",
    after: "Stylist calendar, packages, loyalty",
  },
  {
    icon: "🏪",
    name: "Retail stores",
    before: "Stock guessed by memory",
    after: "Catalogue, inventory, delivery, invoices",
  },
  {
    icon: "🎓",
    name: "Institutes",
    before: "Notice boards, WhatsApp chaos",
    after: "Admissions, batches, fees, attendance",
  },
  {
    icon: "🏋️",
    name: "Fitness centres",
    before: "Renewals chased by hand",
    after: "Memberships, plans, check-ins, trainers",
  },
];

export default function Industries() {
  const ref = useRef(null);
  useReveal(ref);
  useGlowCards(ref);

  return (
    <section className="industries" id="industries" ref={ref}>
      <div className="container">
        <span className="section-label reveal">Section 02 — Industries</span>
        <h2 className="section-heading reveal">
          Six trades. One shift from shop to system.
        </h2>
        <div className="industries__grid">
          {industries.map((ind, i) => (
            <div
              key={ind.name}
              className={`industry-card reveal reveal-delay-${Math.min(i + 1, 5)}`}
              data-glow=""
            >
              <div className="industry-card__icon">{ind.icon}</div>
              <h3 className="industry-card__name">{ind.name}</h3>
              <p className="industry-card__before">{ind.before}</p>
              <p className="industry-card__after">{ind.after}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
