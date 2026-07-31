import { useState } from "react";
import { useToast } from "../context/ToastContext";
import { isValidEmail } from "../utils/validators";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const { addToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    addToast("You're subscribed! Watch your inbox for updates.", "success", "bi-envelope-check");
    setEmail("");
  };

  return (
    <section className="position-relative overflow-hidden">
      <div className="container-xl">
        <div className="lh-card p-4 p-md-5 text-center position-relative overflow-hidden" style={{ background: "var(--lh-gradient-hero)", border: "none" }}>
          <div className="lh-blob-bg lh-float" style={{ width: 240, height: 240, background: "#fff", top: -80, left: -60 }} />
          <div className="lh-blob-bg lh-float lh-float-delay-1" style={{ width: 200, height: 200, background: "#fff", bottom: -70, right: -40 }} />
          <div className="position-relative" style={{ zIndex: 1 }}>
            <span className="lh-hero-eyebrow">
              <i className="bi bi-envelope-paper" /> Newsletter
            </span>
            <h2 className="section-title text-white">Never miss a new course</h2>
            <p className="mb-4" style={{ color: "rgba(255,255,255,0.85)", maxWidth: 480, margin: "0 auto" }}>
              Join 120,000+ learners getting curated course recommendations and learning tips every week.
            </p>
            <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: 460 }}>
              <div className="d-flex flex-column flex-sm-row gap-2">
                <input
                  type="email"
                  className="lh-form-control flex-fill"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                />
                <button type="submit" className="btn-lh btn-lh-accent flex-shrink-0">
                  Subscribe
                </button>
              </div>
              {error && <div className="lh-error-text justify-content-center mt-2 text-white">{error}</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
