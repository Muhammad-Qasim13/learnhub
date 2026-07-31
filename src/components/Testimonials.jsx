import { testimonials } from "../data/content";
import StarRating from "./StarRating";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section>
      <div className="container-xl">
        <div className="text-center mb-5">
          <span className="section-eyebrow"><i className="bi bi-chat-quote" /> Testimonials</span>
          <h2 className="section-title">Loved by learners worldwide</h2>
          <p className="section-subtitle mx-auto">Real stories from people who changed their careers through LearnHub.</p>
        </div>
        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div className="col-lg-4 col-md-6" key={t.id}>
              <Reveal delay={(i % 3) + 1}>
                <div className="lh-card p-4 h-100 lh-hover-lift">
                  <StarRating rating={t.rating} showValue={false} size="1rem" />
                  <p className="mt-3 mb-4" style={{ fontSize: "0.95rem", fontStyle: "italic" }}>&ldquo;{t.text}&rdquo;</p>
                  <div className="d-flex align-items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="lh-avatar" style={{ width: 46, height: 46 }} />
                    <div>
                      <div className="fw-semibold" style={{ fontSize: "0.9rem" }}>{t.name}</div>
                      <div style={{ fontSize: "0.78rem", color: "var(--lh-text-light)" }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
