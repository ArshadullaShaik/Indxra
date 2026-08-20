"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useReveal } from "./hooks";

const tabData = {
  appointments: {
    headers: ["Customer", "Service", "Time", "Status"],
    rows: [
      { name: "Priya Sharma", col2: "Hair Colour", col3: "10:00 AM", badge: "Confirmed", badgeClass: "badge--green" },
      { name: "Rahul Verma", col2: "Beard Trim", col3: "10:30 AM", badge: "Confirmed", badgeClass: "badge--green" },
      { name: "Anita Desai", col2: "Facial + Cleanup", col3: "11:00 AM", badge: "Pending", badgeClass: "badge--amber" },
      { name: "Kiran Patel", col2: "Haircut", col3: "11:45 AM", badge: "Confirmed", badgeClass: "badge--green" },
      { name: "Meena Joshi", col2: "Bridal Package", col3: "2:00 PM", badge: "In Progress", badgeClass: "badge--blue" },
    ],
  },
  customers: {
    headers: ["Name", "Visits", "Last Visit", "Loyalty"],
    rows: [
      { name: "Priya Sharma", col2: "24", col3: "Today", badge: "Gold", badgeClass: "badge--green" },
      { name: "Sunita Reddy", col2: "18", col3: "2 days ago", badge: "Silver", badgeClass: "badge--amber" },
      { name: "Amit Kumar", col2: "12", col3: "1 week ago", badge: "Silver", badgeClass: "badge--amber" },
      { name: "Deepa Nair", col2: "8", col3: "2 weeks ago", badge: "Bronze", badgeClass: "badge--blue" },
      { name: "Vikram Singh", col2: "3", col3: "1 month ago", badge: "New", badgeClass: "badge--red" },
    ],
  },
  inventory: {
    headers: ["Product", "Stock", "Reorder At", "Status"],
    rows: [
      { name: "L'Oréal Hair Colour", col2: "4 units", col3: "10 units", badge: "Low", badgeClass: "badge--red" },
      { name: "Wella Shampoo 500ml", col2: "22 units", col3: "10 units", badge: "OK", badgeClass: "badge--green" },
      { name: "Facial Kit — Gold", col2: "7 units", col3: "5 units", badge: "Watch", badgeClass: "badge--amber" },
      { name: "Beard Oil 100ml", col2: "15 units", col3: "8 units", badge: "OK", badgeClass: "badge--green" },
      { name: "Disposable Razors", col2: "3 packs", col3: "5 packs", badge: "Low", badgeClass: "badge--red" },
    ],
  },
  orders: {
    headers: ["Order", "Customer", "Amount", "Status"],
    rows: [
      { name: "#1042", col2: "Priya Sharma", col3: "₹2,400", badge: "Paid", badgeClass: "badge--green" },
      { name: "#1041", col2: "Rahul Verma", col3: "₹350", badge: "Paid", badgeClass: "badge--green" },
      { name: "#1040", col2: "Anita Desai", col3: "₹1,800", badge: "Pending", badgeClass: "badge--amber" },
      { name: "#1039", col2: "Kiran Patel", col3: "₹500", badge: "Paid", badgeClass: "badge--green" },
      { name: "#1038", col2: "Meena Joshi", col3: "₹15,000", badge: "Partial", badgeClass: "badge--blue" },
    ],
  },
};

const barData = [
  { value: "₹8k", label: "Mon", height: 40, accent: false },
  { value: "₹13k", label: "Tue", height: 65, accent: false },
  { value: "₹10k", label: "Wed", height: 50, accent: false },
  { value: "₹16k", label: "Thu", height: 80, accent: true },
  { value: "₹19k", label: "Fri", height: 95, accent: true },
  { value: "₹20k", label: "Sat", height: 100, accent: true },
  { value: "₹6k", label: "Sun", height: 30, accent: false },
];

function AnimatedCounter({ target, prefix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    if (animated.current) return;
    animated.current = true;
    const duration = 1200;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }, [target]);

  return (
    <span>
      {prefix}
      {value.toLocaleString("en-IN")}
    </span>
  );
}

function TablePanel({ data }) {
  return (
    <table className="console-table">
      <thead>
        <tr>
          {data.headers.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, i) => (
          <tr key={i}>
            <td className="name">{row.name}</td>
            <td>{row.col2}</td>
            <td>{row.col3}</td>
            <td>
              <span className={`badge ${row.badgeClass}`}>{row.badge}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ProductConsole() {
  const [activeTab, setActiveTab] = useState("appointments");
  const [barsAnimated, setBarsAnimated] = useState(false);
  const ref = useRef(null);
  useReveal(ref);

  const tabs = [
    { id: "appointments", label: "Appointments" },
    { id: "customers", label: "Customers" },
    { id: "inventory", label: "Inventory" },
    { id: "orders", label: "Orders" },
    { id: "analytics", label: "Analytics" },
  ];

  const handleTabClick = useCallback((tabId) => {
    setActiveTab(tabId);
    if (tabId === "analytics") {
      setBarsAnimated(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setBarsAnimated(true);
        });
      });
    }
  }, []);

  return (
    <section className="product" id="work" ref={ref}>
      <div className="container">
        <span className="section-label reveal">Section 04 — The product</span>
        <h2 className="section-heading reveal">
          One console behind the counter.
        </h2>

        <div className="console reveal reveal-delay-1">
          <div className="console__header">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`console__tab${activeTab === tab.id ? " active" : ""}`}
                onClick={() => handleTabClick(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="console__body">
            {/* Table panels */}
            {Object.entries(tabData).map(([key, data]) => (
              <div
                key={key}
                className={`console__panel${activeTab === key ? " active" : ""}`}
              >
                <TablePanel data={data} />
              </div>
            ))}

            {/* Analytics panel */}
            <div
              className={`console__panel${activeTab === "analytics" ? " active" : ""}`}
            >
              <div className="analytics-stats">
                <div>
                  <div className="analytics-stat-label">Revenue Today</div>
                  <div className="analytics-stat-value analytics-stat-value--accent">
                    {activeTab === "analytics" && (
                      <AnimatedCounter target={19550} prefix="₹" />
                    )}
                  </div>
                </div>
                <div>
                  <div className="analytics-stat-label">Appointments</div>
                  <div className="analytics-stat-value">
                    {activeTab === "analytics" && (
                      <AnimatedCounter target={14} />
                    )}
                  </div>
                </div>
                <div>
                  <div className="analytics-stat-label">New Customers</div>
                  <div className="analytics-stat-value">
                    {activeTab === "analytics" && (
                      <AnimatedCounter target={6} />
                    )}
                  </div>
                </div>
              </div>
              <div className="analytics-chart-label">Weekly Revenue</div>
              <div className="analytics-bars">
                {barData.map((bar) => (
                  <div
                    key={bar.label}
                    className={`analytics-bar ${bar.accent ? "analytics-bar--accent" : "analytics-bar--dim"}`}
                    style={{
                      height: barsAnimated ? `${bar.height}%` : "0%",
                    }}
                  >
                    <div className="analytics-bar__value">{bar.value}</div>
                    <div className="analytics-bar__label">{bar.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
