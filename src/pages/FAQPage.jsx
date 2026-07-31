import { useState, useMemo } from "react";
import { NavLink } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import FAQAccordion from "../components/FAQAccordion";
import { faqs } from "../data/content";

export default function FAQPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query) return faqs;
    const q = query.toLowerCase();
    return faqs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  return (
    <div>
      <section className="lh-hero" style={{ padding: "150px 0 80px" }}>
        <div className="container-xl lh-hero-content text-center">
          <span className="lh-hero-eyebrow mx-auto"><i className="bi bi-question-circle" /> Help Center</span>
          <h1 className="lh-hero-title mx-auto" style={{ maxWidth: 620 }}>Frequently asked questions</h1>
          <p className="lh-hero-subtitle mx-auto text-center mb-4">Search our knowledge base or browse common questions below.</p>
          <div className="mx-auto" style={{ maxWidth: 480 }}>
            <SearchBar value={query} onChange={setQuery} placeholder="Search FAQs..." size="lg" />
          </div>
        </div>
      </section>

      <section>
        <div className="container-xl">
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            {filtered.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-search" style={{ fontSize: "2.2rem", color: "var(--lh-text-muted)" }} />
                <h3 className="h5 mt-3">No results for "{query}"</h3>
                <p style={{ color: "var(--lh-text-light)" }}>Try a different search term, or contact our support team.</p>
              </div>
            ) : (
              <FAQAccordion items={filtered} />
            )}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl text-center">
          <span className="section-eyebrow"><i className="bi bi-life-preserver" /> Still stuck?</span>
          <h2 className="section-title">Our support team is here to help</h2>
          <p className="section-subtitle mx-auto mb-4">Reach out and we'll typically respond within 24 hours.</p>
          <NavLink to="/contact" className="btn-lh btn-lh-primary btn-lh-lg">Contact Support</NavLink>
        </div>
      </section>
    </div>
  );
}
