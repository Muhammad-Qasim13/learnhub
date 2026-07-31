import { useState } from "react";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="d-flex flex-column gap-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.q} className="lh-card overflow-hidden">
            <button
              type="button"
              className="d-flex justify-content-between align-items-center w-100 p-3 p-md-4 border-0 bg-transparent text-start"
              onClick={() => setOpenIndex(open ? -1 : index)}
              aria-expanded={open}
            >
              <span className="fw-semibold" style={{ fontSize: "0.98rem" }}>{item.q}</span>
              <span
                className="lh-icon-circle flex-shrink-0 ms-3"
                style={{
                  width: 32,
                  height: 32,
                  fontSize: "0.9rem",
                  background: open ? "var(--lh-gradient-primary)" : "var(--lh-bg-alt)",
                  color: open ? "#fff" : "var(--lh-text-dark)",
                  transition: "transform 0.3s ease",
                  transform: open ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                <i className="bi bi-plus" />
              </span>
            </button>
            <div
              style={{
                maxHeight: open ? 300 : 0,
                overflow: "hidden",
                transition: "max-height 0.35s ease",
              }}
            >
              <p className="px-3 px-md-4 pb-4 mb-0" style={{ fontSize: "0.92rem" }}>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
