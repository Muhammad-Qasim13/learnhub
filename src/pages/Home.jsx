import { NavLink } from "react-router-dom";
import Hero from "../components/Hero";
import CourseCard from "../components/CourseCard";
import CategoryCard from "../components/CategoryCard";
import InstructorCard from "../components/InstructorCard";
import Testimonials from "../components/Testimonials";
import FAQAccordion from "../components/FAQAccordion";
import Newsletter from "../components/Newsletter";
import Reveal from "../components/Reveal";
import useCountUp from "../hooks/useCountUp";
import { courses, categories, instructors } from "../data/courses";
import { faqs } from "../data/content";

const STATS = [
  { label: "Courses", end: 1240, suffix: "+", icon: "bi-collection-play" },
  { label: "Active learners", end: 1000000, suffix: "+", icon: "bi-people" },
  { label: "Expert instructors", end: 320, suffix: "+", icon: "bi-person-video3" },
  { label: "Certificates issued", end: 480000, suffix: "+", icon: "bi-patch-check" },
];

const WHY_ITEMS = [
  { icon: "bi-camera-reels", title: "Project-based learning", text: "Every course ends with real projects you can add straight to your portfolio." },
  { icon: "bi-person-check", title: "Taught by practitioners", text: "Instructors are working professionals from companies like Careem, Daraz, and NetSol Technologies." },
  { icon: "bi-infinity", title: "Lifetime access", text: "Enroll once and keep access to course updates forever, on any device." },
  { icon: "bi-patch-check", title: "Verified certificates", text: "Earn certificates recognized by our network of hiring partners." },
];

function StatItem({ stat }) {
  const [ref, value] = useCountUp(stat.end);
  const display = stat.end >= 1000 ? `${(value / (stat.end >= 1000000 ? 1000000 : 1000)).toFixed(stat.end >= 1000000 ? 1 : 0)}${stat.end >= 1000000 ? "M" : "K"}` : value;
  return (
    <div ref={ref} className="lh-stat-card h-100">
      <div className="lh-icon-circle mx-auto mb-3" style={{ width: 52, height: 52, fontSize: "1.3rem" }}>
        <i className={`bi ${stat.icon}`} />
      </div>
      <div className="lh-stat-number">{display}{stat.suffix}</div>
      <div style={{ fontSize: "0.88rem", color: "var(--lh-text-light)" }}>{stat.label}</div>
    </div>
  );
}

export default function Home() {
  const featured = courses.filter((c) => c.bestseller).slice(0, 8);

  return (
    <div>
      <Hero />

      {/* Categories */}
      <section>
        <div className="container-xl">
          <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
            <div>
              <span className="section-eyebrow"><i className="bi bi-grid" /> Browse</span>
              <h2 className="section-title mb-0">Explore by category</h2>
            </div>
            <NavLink to="/courses" className="btn-lh btn-lh-outline">View all courses</NavLink>
          </div>
          <div className="row g-3 g-md-4">
            {categories.map((cat, i) => (
              <div className="col-6 col-md-3" key={cat.id}>
                <Reveal delay={(i % 4) + 1}><CategoryCard category={cat} /></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl">
          <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
            <div>
              <span className="section-eyebrow"><i className="bi bi-fire" /> Featured</span>
              <h2 className="section-title mb-0">Bestselling courses this month</h2>
            </div>
            <NavLink to="/courses" className="btn-lh btn-lh-primary">Browse all</NavLink>
          </div>
          <div className="row g-4">
            {featured.map((course, i) => (
              <div className="col-lg-3 col-md-6" key={course.id}>
                <Reveal delay={(i % 4) + 1}><CourseCard course={course} /></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section>
        <div className="container-xl">
          <div className="row g-3 g-md-4">
            {STATS.map((s) => (
              <div className="col-6 col-md-3" key={s.label}>
                <StatItem stat={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="section-eyebrow"><i className="bi bi-award" /> Why LearnHub</span>
            <h2 className="section-title">Built for people who finish what they start</h2>
            <p className="section-subtitle mx-auto">We designed every part of LearnHub around outcomes, not just content.</p>
          </div>
          <div className="row g-4">
            {WHY_ITEMS.map((item, i) => (
              <div className="col-lg-3 col-md-6" key={item.title}>
                <Reveal delay={(i % 4) + 1}>
                  <div className="lh-card p-4 h-100 lh-hover-lift">
                    <div className="lh-icon-circle mb-3">
                      <i className={`bi ${item.icon}`} />
                    </div>
                    <h3 className="h6 mb-2">{item.title}</h3>
                    <p style={{ fontSize: "0.88rem" }} className="mb-0">{item.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Instructors */}
      <section>
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="section-eyebrow"><i className="bi bi-person-video3" /> Instructors</span>
            <h2 className="section-title">Learn from top instructors</h2>
            <p className="section-subtitle mx-auto">Industry practitioners who bring real-world experience to every lesson.</p>
          </div>
          <div className="row g-4">
            {instructors.map((ins, i) => (
              <div className="col-lg-2 col-md-4 col-6" key={ins.id}>
                <Reveal delay={(i % 6) + 1}><InstructorCard instructor={ins} /></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* FAQ */}
      <section style={{ background: "var(--lh-bg-alt)" }}>
        <div className="container-xl">
          <div className="row g-5 align-items-start">
            <div className="col-lg-4">
              <span className="section-eyebrow"><i className="bi bi-question-circle" /> FAQ</span>
              <h2 className="section-title">Frequently asked questions</h2>
              <p className="section-subtitle">Can't find what you're looking for?</p>
              <NavLink to="/contact" className="btn-lh btn-lh-primary">Contact support</NavLink>
            </div>
            <div className="col-lg-8">
              <FAQAccordion items={faqs.slice(0, 4)} />
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
