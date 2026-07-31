import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { validateRegisterForm, passwordStrength } from "../utils/validators";

export default function Register() {
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", agree: false });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const strength = passwordStrength(form.password);

  const update = (field) => (e) => {
    const value = field === "agree" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateRegisterForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const result = register(form);
    setSubmitting(false);

    if (!result.success) {
      addToast(result.message, "error", "bi-exclamation-circle");
      return;
    }
    addToast(`Welcome to LearnHub, ${form.name.split(" ")[0]}!`, "success", "bi-stars");
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="lh-auth-wrap">
      <div className="lh-blob-bg lh-float" style={{ width: 260, height: 260, background: "var(--lh-secondary)", top: -80, right: "10%" }} />
      <div className="lh-blob-bg lh-float lh-float-delay-1" style={{ width: 220, height: 220, background: "var(--lh-accent)", bottom: -60, left: "8%" }} />
      <div className="container-xl position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="lh-auth-card row g-0">
              <div className="col-md-7 p-4 p-md-5 order-2 order-md-1">
                <h1 className="h3 mb-1">Create your account</h1>
                <p className="section-subtitle mb-4">
                  Already learning with us? <NavLink to="/login" style={{ color: "var(--lh-primary)", fontWeight: 600 }}>Log in</NavLink>
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="lh-form-label" htmlFor="name">Full name</label>
                    <input
                      id="name"
                      type="text"
                      className={`lh-form-control ${errors.name ? "is-invalid" : ""}`}
                      placeholder="Ali Raza"
                      value={form.name}
                      onChange={update("name")}
                    />
                    {errors.name && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.name}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="lh-form-label" htmlFor="reg-email">Email address</label>
                    <input
                      id="reg-email"
                      type="email"
                      className={`lh-form-control ${errors.email ? "is-invalid" : ""}`}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={update("email")}
                    />
                    {errors.email && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.email}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="lh-form-label" htmlFor="reg-password">Password</label>
                    <div className="position-relative">
                      <input
                        id="reg-password"
                        type={showPassword ? "text" : "password"}
                        className={`lh-form-control ${errors.password ? "is-invalid" : ""}`}
                        placeholder="At least 8 characters"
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
                    {form.password && (
                      <>
                        <div className="lh-password-strength">
                          <div
                            className="lh-password-strength-bar"
                            style={{ width: `${(strength.score / 5) * 100}%`, background: strength.color }}
                          />
                        </div>
                        <div style={{ fontSize: "0.78rem", color: strength.color }} className="mt-1 fw-semibold">{strength.label}</div>
                      </>
                    )}
                    {errors.password && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.password}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="lh-form-label" htmlFor="confirm-password">Confirm password</label>
                    <input
                      id="confirm-password"
                      type={showPassword ? "text" : "password"}
                      className={`lh-form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                      placeholder="Re-enter your password"
                      value={form.confirmPassword}
                      onChange={update("confirmPassword")}
                    />
                    {errors.confirmPassword && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.confirmPassword}</div>}
                  </div>

                  <div className="mb-4">
                    <label className="d-flex align-items-start gap-2 lh-cursor-pointer" style={{ fontSize: "0.86rem" }}>
                      <input type="checkbox" className="form-check-input mt-1" checked={form.agree} onChange={update("agree")} />
                      <span>I agree to the <a href="#" style={{ color: "var(--lh-primary)" }}>Terms of Service</a> and <a href="#" style={{ color: "var(--lh-primary)" }}>Privacy Policy</a>.</span>
                    </label>
                    {errors.agree && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.agree}</div>}
                  </div>

                  <button type="submit" className="btn-lh btn-lh-primary btn-lh-block btn-lh-lg" disabled={submitting}>
                    {submitting ? <><i className="bi bi-arrow-repeat" /> Creating account...</> : "Create Account"}
                  </button>
                </form>
              </div>

              <div className="col-md-5 d-none d-md-flex order-1 order-md-2">
                <div className="lh-auth-visual">
                  <div className="lh-blob-bg lh-float" style={{ width: 180, height: 180, background: "#fff", bottom: -50, left: -40 }} />
                  <span className="lh-hero-eyebrow"><i className="bi bi-rocket-takeoff" /> Join LearnHub</span>
                  <h2 className="text-white mb-3">Start learning something new today</h2>
                  <p style={{ color: "rgba(255,255,255,0.85)" }}>
                    Join over a million learners building real skills with project-based courses and expert instructors.
                  </p>
                  <div className="d-flex gap-4 mt-4">
                    <div>
                      <div className="lh-hero-stat-number">1,240+</div>
                      <div className="lh-hero-stat-label">Courses</div>
                    </div>
                    <div>
                      <div className="lh-hero-stat-number">320+</div>
                      <div className="lh-hero-stat-label">Instructors</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
