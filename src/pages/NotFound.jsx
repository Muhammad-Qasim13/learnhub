import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="lh-hero" style={{ minHeight: "calc(100vh - var(--lh-navbar-height))", display: "flex", alignItems: "center", padding: "60px 0" }}>
      <div className="lh-blob-bg lh-float" style={{ width: 280, height: 280, background: "#fff", top: "10%", left: "8%" }} />
      <div className="lh-blob-bg lh-float lh-float-delay-1" style={{ width: 220, height: 220, background: "#fff", bottom: "5%", right: "10%" }} />
      <div className="container-xl lh-hero-content text-center position-relative">
        <div style={{ fontSize: "clamp(5rem, 14vw, 9rem)", fontWeight: 800, fontFamily: "var(--lh-font-display)", lineHeight: 1, color: "#fff", opacity: 0.92 }}>
          404
        </div>
        <h1 className="text-white mb-3" style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)" }}>Looks like this lesson doesn't exist</h1>
        <p className="lh-hero-subtitle mx-auto text-center">
          The page you're looking for may have been moved, renamed, or never existed. Let's get you back on track.
        </p>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <NavLink to="/" className="btn-lh btn-lh-accent btn-lh-lg">
            <i className="bi bi-house" /> Back to Home
          </NavLink>
          <NavLink to="/courses" className="btn-lh btn-lh-lg" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)" }}>
            <i className="bi bi-search" /> Browse Courses
          </NavLink>
        </div>
      </div>
    </div>
  );
}
