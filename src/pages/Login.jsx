import { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { validateLoginForm } from "../utils/validators";
import { DEMO_EMAIL, DEMO_PASSWORD } from "../utils/seedDemo";

export default function Login() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/dashboard";

  const rememberedEmail = typeof window !== "undefined" ? window.localStorage.getItem("learnhub_remember") : null;
  const [form, setForm] = useState({ email: rememberedEmail || "", password: "", remember: !!rememberedEmail });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (e) => {
    const value = field === "remember" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const result = login(form);
    setSubmitting(false);

    if (!result.success) {
      addToast(result.message, "error", "bi-exclamation-circle");
      return;
    }
    addToast("Welcome back!", "success", "bi-check-circle");
    navigate(redirectTo, { replace: true });
  };

  const fillDemo = () => {
    const demoForm = { email: DEMO_EMAIL, password: DEMO_PASSWORD, remember: true };
    setForm(demoForm);
    setErrors({});
    const result = login(demoForm);
    if (result.success) {
      addToast("Logged in with the demo account!", "success", "bi-stars");
      navigate(redirectTo, { replace: true });
    }
  };

  return (
    <div className="lh-auth-wrap">
      <div className="lh-blob-bg lh-float" style={{ width: 260, height: 260, background: "var(--lh-primary)", top: -80, left: "10%" }} />
      <div className="lh-blob-bg lh-float lh-float-delay-1" style={{ width: 220, height: 220, background: "var(--lh-secondary)", bottom: -60, right: "8%" }} />
      <div className="container-xl position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="lh-auth-card row g-0">
              <div className="col-md-5 d-none d-md-flex">
                <div className="lh-auth-visual">
                  <div className="lh-blob-bg lh-float" style={{ width: 180, height: 180, background: "#fff", top: -50, right: -40 }} />
                  <span className="lh-hero-eyebrow"><i className="bi bi-mortarboard" /> LearnHub</span>
                  <h2 className="text-white mb-3">Pick up right where you left off</h2>
                  <p style={{ color: "rgba(255,255,255,0.85)" }}>
                    Log in to track your progress, keep your streak alive, and access every course you've enrolled in.
                  </p>
                  <div className="d-flex flex-column gap-3 mt-4">
                    <div className="d-flex align-items-center gap-2 text-white">
                      <i className="bi bi-check-circle-fill" /> <span style={{ fontSize: "0.9rem" }}>Lifetime access to your courses</span>
                    </div>
                    <div className="d-flex align-items-center gap-2 text-white">
                      <i className="bi bi-check-circle-fill" /> <span style={{ fontSize: "0.9rem" }}>Certificates on completion</span>
                    </div>
                    <div className="d-flex align-items-center gap-2 text-white">
                      <i className="bi bi-check-circle-fill" /> <span style={{ fontSize: "0.9rem" }}>Learn on any device</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-7 p-4 p-md-5">
                <h1 className="h3 mb-1">Log in to LearnHub</h1>
                <p className="section-subtitle mb-4">New here? <NavLink to="/register" style={{ color: "var(--lh-primary)", fontWeight: 600 }}>Create an account</NavLink></p>

                <div className="lh-card p-3 mb-4" style={{ background: "var(--lh-bg-alt)", border: "none" }}>
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <span style={{ fontSize: "0.85rem" }}><i className="bi bi-info-circle me-2" />Want to explore first? Try a pre-loaded demo account.</span>
                    <button type="button" className="btn-lh btn-lh-ghost btn-lh-sm" onClick={fillDemo}>Log in with demo account</button>
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="lh-form-label" htmlFor="email">Email address</label>
                    <input
                      id="email"
                      type="email"
                      className={`lh-form-control ${errors.email ? "is-invalid" : ""}`}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={update("email")}
                    />
                    {errors.email && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.email}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="lh-form-label" htmlFor="password">Password</label>
                    <div className="position-relative">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className={`lh-form-control ${errors.password ? "is-invalid" : ""}`}
                        placeholder="Enter your password"
                        style={{ paddingRight: 44 }}
                        value={form.password}
                        onChange={update("password")}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="btn-lh-icon"
                        style={{ position: "absolute", right: 4, top: 4, width: 36, height: 36, boxShadow: "none", border: "none", background: "transparent" }}
                        aria-label="Toggle password visibility"
                      >
                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} />
                      </button>
                    </div>
                    {errors.password && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.password}</div>}
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <label className="d-flex align-items-center gap-2 lh-cursor-pointer" style={{ fontSize: "0.88rem" }}>
                      <input type="checkbox" className="form-check-input mt-0" checked={form.remember} onChange={update("remember")} />
                      Remember me
                    </label>
                    <button
                      type="button"
                      className="p-0 border-0 bg-transparent"
                      style={{ fontSize: "0.88rem", color: "var(--lh-primary)", fontWeight: 600 }}
                      onClick={() => addToast("Password reset link sent (demo only).", "info", "bi-envelope")}
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button type="submit" className="btn-lh btn-lh-primary btn-lh-block btn-lh-lg" disabled={submitting}>
                    {submitting ? <><i className="bi bi-arrow-repeat" /> Logging in...</> : "Log In"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
