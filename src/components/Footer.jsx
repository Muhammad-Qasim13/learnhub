import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="lh-footer">
      <div className="container-xl">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="lh-logo mb-3" style={{ color: "#fff" }}>
              <span className="lh-logo-mark"><i className="bi bi-mortarboard-fill" /></span>
              LearnHub
            </div>
            <p style={{ color: "#94a3b8", fontSize: "0.92rem", maxWidth: 320 }}>
              Practical, project-based courses taught by working professionals. Learn new skills, build a portfolio, and grow your career.
            </p>
            <div className="d-flex gap-2 mt-3">
              <a href="#" className="lh-social-icon" aria-label="Twitter"><i className="bi bi-twitter-x" /></a>
              <a href="#" className="lh-social-icon" aria-label="LinkedIn"><i className="bi bi-linkedin" /></a>
              <a href="#" className="lh-social-icon" aria-label="Instagram"><i className="bi bi-instagram" /></a>
              <a href="#" className="lh-social-icon" aria-label="YouTube"><i className="bi bi-youtube" /></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h6>Explore</h6>
            <div className="d-flex flex-column gap-2">
              <NavLink to="/courses">All Courses</NavLink>
              <NavLink to="/about">About Us</NavLink>
              <NavLink to="/contact">Contact</NavLink>
              <NavLink to="/faq">FAQ</NavLink>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h6>Account</h6>
            <div className="d-flex flex-column gap-2">
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/my-learning">My Learning</NavLink>
              <NavLink to="/wishlist">Wishlist</NavLink>
              <NavLink to="/certificates">Certificates</NavLink>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <h6>Stay in the loop</h6>
            <p style={{ color: "#94a3b8", fontSize: "0.88rem" }}>Get new course announcements and learning tips in your inbox.</p>
            <form className="d-flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                className="lh-form-control"
                placeholder="you@example.com"
                style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.15)", color: "#fff" }}
              />
              <button type="submit" className="btn-lh btn-lh-primary" style={{ flexShrink: 0 }}>
                <i className="bi bi-send" />
              </button>
            </form>
          </div>
        </div>

        <div className="lh-footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <span style={{ fontSize: "0.82rem" }}>&copy; {new Date().getFullYear()} LearnHub. All rights reserved.</span>
          <div className="d-flex gap-3" style={{ fontSize: "0.82rem" }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
