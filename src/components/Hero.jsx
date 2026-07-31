import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query ? `/courses?q=${encodeURIComponent(query)}` : "/courses");
  };

  return (
    <section className="lh-hero">
      <div className="container-xl">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 lh-hero-content">
            <span className="lh-hero-eyebrow">
              <i className="bi bi-stars" /> Trusted by 1M+ learners worldwide
            </span>
            <h1 className="lh-hero-title">
              Learn skills that <span style={{ color: "#fde68a" }}>actually</span> move your career forward
            </h1>
            <p className="lh-hero-subtitle">
              Project-based courses in development, design, data, and marketing — taught by people who do the work every day.
            </p>
            <form onSubmit={handleSearch} className="lh-hero-search">
              <i className="bi bi-search ms-3" style={{ color: "var(--lh-text-muted)" }} />
              <input
                type="search"
                placeholder="What do you want to learn today?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search courses"
              />
              <button type="submit" className="btn-lh btn-lh-primary">
                Search
              </button>
            </form>

            <div className="lh-hero-stats">
              <div>
                <div className="lh-hero-stat-number">1,240+</div>
                <div className="lh-hero-stat-label">Expert-led courses</div>
              </div>
              <div>
                <div className="lh-hero-stat-number">1M+</div>
                <div className="lh-hero-stat-label">Active learners</div>
              </div>
              <div>
                <div className="lh-hero-stat-number">4.8/5</div>
                <div className="lh-hero-stat-label">Average rating</div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 d-none d-lg-block">
            <div className="lh-hero-visual position-relative" style={{ height: 440 }}>
              <img
                src="https://picsum.photos/seed/learnhub-hero/560/560"
                alt="Student learning online"
                style={{ borderRadius: 28, width: "100%", height: "100%", objectFit: "cover", boxShadow: "var(--lh-shadow-lg)" }}
              />
              <div className="lh-hero-floating-card lh-float" style={{ top: 20, left: -30 }}>
                <span className="lh-icon-circle" style={{ width: 40, height: 40, fontSize: "1.1rem" }}>
                  <i className="bi bi-patch-check-fill" />
                </span>
                <div>
                  <div>Certificate earned</div>
                  <div style={{ fontSize: "0.72rem", color: "#64748B", fontWeight: 400 }}>UI/UX Design</div>
                </div>
              </div>
              <div className="lh-hero-floating-card lh-float lh-float-delay-1" style={{ bottom: 40, right: -20 }}>
                <span className="lh-icon-circle" style={{ width: 40, height: 40, fontSize: "1.1rem", background: "var(--lh-gradient-accent)" }}>
                  <i className="bi bi-graph-up-arrow" />
                </span>
                <div>
                  <div>92% completion rate</div>
                  <div style={{ fontSize: "0.72rem", color: "#64748B", fontWeight: 400 }}>This month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
