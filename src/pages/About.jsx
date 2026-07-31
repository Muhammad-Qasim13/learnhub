import { NavLink } from "react-router-dom";
import { team, timeline } from "../data/content";
import Reveal from "../components/Reveal";
import useCountUp from "../hooks/useCountUp";

const VALUES = [
  { icon: "bi-bullseye", title: "Outcomes over hours", text: "We measure success by skills gained and careers changed, not minutes watched." },
  { icon: "bi-people", title: "Community first", text: "Learning sticks when it's social. Every course connects you with fellow learners." },
  { icon: "bi-shield-check", title: "Radical quality", text: "Every course is reviewed for accuracy, pacing, and real-world relevance before it ships." },
  { icon: "bi-globe", title: "Accessible to all", text: "Flexible pricing and free resources so cost is never the reason someone can't learn." },
];

const STATS = [
  { label: "Learners across Pakistan", end: 1000000, icon: "bi-people-fill" },
  { label: "Cities reached", end: 45, icon: "bi-geo-alt-fill" },
  { label: "Expert instructors", end: 320, icon: "bi-person-video3" },
  { label: "Courses published", end: 1240, icon: "bi-collection-play" },
];

function StatBlock({ stat }) {
  const [ref, value] = useCountUp(stat.end);
  const display = stat.end >= 1000000 ? `${(value / 1000000).toFixed(1)}M` : stat.end >= 1000 ? `${(value / 1000).toFixed(1)}K` : value;
  return (
    <div ref={ref} className="lh-stat-card h-100">
      <div className="lh-icon-circle mx-auto mb-3" style={{ width: 52, height: 52, fontSize: "1.3rem" }}>
        <i className={`bi ${stat.icon}`} />
      </div>
      <div className="lh-stat-number">{display}+</div>
      <div style={{ fontSize: "0.88rem", color: "var(--lh-text-light)" }}>{stat.label}</div>
    </div>
  );
}

export default function About() {
  return (
    <div>
      <section className="lh-hero" style={{ padding: "150px 0 90px" }}>
        <div className="container-xl lh-hero-content text-center">
          <span className="lh-hero-eyebrow mx-auto"><i className="bi bi-heart" /> Our Story</span>
          <h1 className="lh-hero-title mx-auto" style={{ maxWidth: 720 }}>We believe anyone can build a new career through learning</h1>
          <p className="lh-hero-subtitle mx-auto text-center">
            LearnHub started in 2021 with a simple idea: online courses should feel like working alongside a mentor, not watching a lecture. Five years later, over a million learners agree.
          </p>
        </div>
      </section>

      <section>
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <span className="section-eyebrow"><i className="bi bi-flag" /> Mission</span>
              <h2 className="section-title">Make world-class skills training accessible to everyone, everywhere</h2>
              <p className="section-subtitle">
                We partner with working practitioners to build project-based courses that mirror real jobs, not textbooks. Every course is designed to leave you with something you can point to: a shipped app, a design portfolio, a working campaign.
              </p>
            </div>
            <div className="col-lg-6">
              <span className="section-eyebrow"><i className="bi bi-eye" /> Vision</span>
              <h2 className="section-title">A world where your next career is one course away</h2>
              <p className="section-subtitle">
                We're building toward a future where switching careers, leveling up, or starting a business no longer requires years of formal schooling — just focused, practical learning and a community that pushes you forward.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl">
          <div className="row g-3 g-md-4">
            {STATS.map((s) => (
              <div className="col-6 col-md-3" key={s.label}><StatBlock stat={s} /></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="section-eyebrow"><i className="bi bi-gem" /> Core Values</span>
            <h2 className="section-title">What guides every decision we make</h2>
          </div>
          <div className="row g-4">
            {VALUES.map((v, i) => (
              <div className="col-md-6 col-lg-3" key={v.title}>
                <Reveal delay={(i % 4) + 1}>
                  <div className="lh-card p-4 h-100 lh-hover-lift">
                    <div className="lh-icon-circle mb-3"><i className={`bi ${v.icon}`} /></div>
                    <h3 className="h6 mb-2">{v.title}</h3>
                    <p style={{ fontSize: "0.88rem" }} className="mb-0">{v.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="section-eyebrow"><i className="bi bi-signpost-split" /> Our Journey</span>
            <h2 className="section-title">Five years of milestones</h2>
          </div>
          <div className="d-flex flex-column gap-4" style={{ maxWidth: 720, margin: "0 auto" }}>
            {timeline.map((item, i) => (
              <Reveal delay={(i % 4) + 1} key={item.year}>
                <div className="d-flex gap-4 align-items-start">
                  <div className="lh-badge lh-badge-primary flex-shrink-0" style={{ fontSize: "0.9rem", padding: "8px 16px" }}>{item.year}</div>
                  <div className="lh-card p-3 flex-fill">
                    <h3 className="h6 mb-1">{item.title}</h3>
                    <p className="mb-0" style={{ fontSize: "0.88rem" }}>{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="section-eyebrow"><i className="bi bi-people" /> Our Team</span>
            <h2 className="section-title">The people building LearnHub</h2>
          </div>
          <div className="row g-4">
            {team.map((member, i) => (
              <div className="col-md-6 col-lg-3" key={member.name}>
                <Reveal delay={(i % 4) + 1}>
                  <div className="lh-card p-4 text-center h-100 lh-hover-lift">
                    <img src={member.avatar} alt={member.name} className="lh-avatar mx-auto mb-3" style={{ width: 84, height: 84 }} />
                    <h3 className="h6 mb-1">{member.name}</h3>
                    <p className="mb-2" style={{ fontSize: "0.82rem", color: "var(--lh-primary)" }}>{member.role}</p>
                    <p style={{ fontSize: "0.85rem" }} className="mb-0">{member.bio}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl text-center">
          <h2 className="section-title">Ready to start your journey?</h2>
          <p className="section-subtitle mx-auto mb-4">Join over a million learners already building new skills on LearnHub.</p>
          <NavLink to="/courses" className="btn-lh btn-lh-primary btn-lh-lg">Explore Courses</NavLink>
        </div>
      </section>
    </div>
  );
}
