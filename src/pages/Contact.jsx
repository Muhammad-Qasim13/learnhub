import { useState } from "react";
import { useToast } from "../context/ToastContext";
import { validateContactForm } from "../utils/validators";
import FAQAccordion from "../components/FAQAccordion";
import { faqs } from "../data/content";

const OFFICES = [
  { city: "Lahore, Punjab", address: "3rd Floor, Arfa Software Technology Park, Ferozepur Road", icon: "bi-building" },
  { city: "Karachi, Sindh", address: "Suite 402, Business Bay, Shahrah-e-Faisal", icon: "bi-building" },
  { city: "Islamabad, ICT", address: "NASTP Technology Park, Blue Area", icon: "bi-building" },
];

const SOCIALS = [
  { icon: "bi-twitter-x", label: "Twitter / X" },
  { icon: "bi-linkedin", label: "LinkedIn" },
  { icon: "bi-instagram", label: "Instagram" },
  { icon: "bi-youtube", label: "YouTube" },
];

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { addToast } = useToast();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      addToast("Message sent! Our team will reply within 24 hours.", "success", "bi-send-check");
      setForm(EMPTY_FORM);
    }, 700);
  };

  return (
    <div>
      <section className="lh-hero" style={{ padding: "150px 0 80px" }}>
        <div className="container-xl lh-hero-content text-center">
          <span className="lh-hero-eyebrow mx-auto"><i className="bi bi-chat-dots" /> Get in touch</span>
          <h1 className="lh-hero-title mx-auto" style={{ maxWidth: 640 }}>We'd love to hear from you</h1>
          <p className="lh-hero-subtitle mx-auto text-center">Questions about a course, partnerships, or press? Send us a message and our team will get back to you shortly.</p>
        </div>
      </section>

      <section>
        <div className="container-xl">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="lh-card p-4 p-md-5">
                <h2 className="h4 mb-4">Send us a message</h2>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="lh-form-label" htmlFor="c-name">Full name</label>
                      <input id="c-name" type="text" className={`lh-form-control ${errors.name ? "is-invalid" : ""}`} placeholder="Ali Raza" value={form.name} onChange={update("name")} />
                      {errors.name && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.name}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="lh-form-label" htmlFor="c-email">Email address</label>
                      <input id="c-email" type="email" className={`lh-form-control ${errors.email ? "is-invalid" : ""}`} placeholder="you@example.com" value={form.email} onChange={update("email")} />
                      {errors.email && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.email}</div>}
                    </div>
                    <div className="col-12">
                      <label className="lh-form-label" htmlFor="c-subject">Subject</label>
                      <select id="c-subject" className={`lh-form-control ${errors.subject ? "is-invalid" : ""}`} value={form.subject} onChange={update("subject")}>
                        <option value="">Choose a topic</option>
                        <option value="course-support">Course support</option>
                        <option value="billing">Billing question</option>
                        <option value="partnership">Instructor partnership</option>
                        <option value="press">Press inquiry</option>
                        <option value="other">Something else</option>
                      </select>
                      {errors.subject && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.subject}</div>}
                    </div>
                    <div className="col-12">
                      <label className="lh-form-label" htmlFor="c-message">Message</label>
                      <textarea id="c-message" rows={5} className={`lh-form-control ${errors.message ? "is-invalid" : ""}`} placeholder="How can we help?" value={form.message} onChange={update("message")} />
                      {errors.message && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.message}</div>}
                    </div>
                  </div>
                  <button type="submit" className="btn-lh btn-lh-primary btn-lh-lg mt-4" disabled={submitting}>
                    {submitting ? <><i className="bi bi-arrow-repeat" /> Sending...</> : <><i className="bi bi-send" /> Send Message</>}
                  </button>
                </form>
              </div>
            </div>

            <div className="col-lg-5">
              <div
                className="lh-card mb-4 d-flex align-items-center justify-content-center"
                style={{ height: 220, background: "var(--lh-gradient-subtle)", border: "1px dashed var(--lh-border)" }}
              >
                <div className="text-center">
                  <i className="bi bi-geo-alt-fill" style={{ fontSize: "2rem", color: "var(--lh-primary)" }} />
                  <p className="mt-2 mb-0" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>Interactive map placeholder</p>
                </div>
              </div>

              <h3 className="h6 mb-3">Our offices</h3>
              <div className="d-flex flex-column gap-3 mb-4">
                {OFFICES.map((office) => (
                  <div key={office.city} className="lh-card p-3 d-flex gap-3 align-items-center">
                    <span className="lh-icon-circle" style={{ width: 44, height: 44, fontSize: "1.1rem" }}><i className={`bi ${office.icon}`} /></span>
                    <div>
                      <div className="fw-semibold" style={{ fontSize: "0.9rem" }}>{office.city}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--lh-text-light)" }}>{office.address}</div>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="h6 mb-3">Follow us</h3>
              <div className="d-flex gap-2">
                {SOCIALS.map((s) => (
                  <a key={s.label} href="#" className="btn-lh-icon" aria-label={s.label}><i className={`bi ${s.icon}`} /></a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="section-eyebrow"><i className="bi bi-question-circle" /> Quick answers</span>
            <h2 className="section-title">Frequently asked questions</h2>
          </div>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <FAQAccordion items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>
    </div>
  );
}
