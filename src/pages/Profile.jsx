import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import { validateProfileForm } from "../utils/validators";
import { formatDate } from "../utils/formatters";
import AchievementCard from "../components/AchievementCard";
import CertificateCard from "../components/CertificateCard";
import { getCourseById } from "../data/courses";

const SIDE_LINKS = [
  { to: "/dashboard", icon: "bi-speedometer2", label: "Dashboard" },
  { to: "/my-learning", icon: "bi-play-circle", label: "My Learning" },
  { to: "/achievements", icon: "bi-award", label: "Achievements" },
  { to: "/certificates", icon: "bi-patch-check", label: "Certificates" },
  { to: "/wishlist", icon: "bi-heart", label: "Wishlist" },
  { to: "/profile", icon: "bi-person", label: "Profile" },
];

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { stats, achievements, badges, certificates } = useData();
  const { addToast } = useToast();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, email: user.email, title: user.title || "", bio: user.bio || "" });
  const [errors, setErrors] = useState({});

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = (e) => {
    e.preventDefault();
    const validationErrors = validateProfileForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    updateProfile(form);
    setEditing(false);
    addToast("Profile updated successfully.", "success", "bi-check-circle");
  };

  const recentBadges = badges.filter((b) => achievements.includes(b.id)).slice(-3);

  return (
    <div className="container-xl py-4 py-md-5">
      <div className="row g-4">
        <div className="col-lg-3">
          <div className="lh-side-nav">
            <div className="text-center pb-3 mb-3 border-bottom">
              <img src={user.avatar} alt={user.name} className="lh-avatar mx-auto mb-2" style={{ width: 76, height: 76 }} />
              <div className="fw-semibold">{user.name}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--lh-text-light)" }}>{user.title || "Lifelong Learner"}</div>
            </div>
            {SIDE_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `lh-side-nav-link ${isActive ? "active" : ""}`}
              >
                <i className={`bi ${link.icon}`} /> {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="section-title mb-0">My Profile</h1>
            {!editing && (
              <button type="button" className="btn-lh btn-lh-outline" onClick={() => setEditing(true)}>
                <i className="bi bi-pencil" /> Edit Profile
              </button>
            )}
          </div>

          <div className="lh-card p-4 p-md-5 mb-4">
            {editing ? (
              <form onSubmit={handleSave}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="lh-form-label" htmlFor="p-name">Full name</label>
                    <input id="p-name" type="text" className={`lh-form-control ${errors.name ? "is-invalid" : ""}`} value={form.name} onChange={update("name")} />
                    {errors.name && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.name}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="lh-form-label" htmlFor="p-email">Email</label>
                    <input id="p-email" type="email" className={`lh-form-control ${errors.email ? "is-invalid" : ""}`} value={form.email} onChange={update("email")} />
                    {errors.email && <div className="lh-error-text"><i className="bi bi-exclamation-circle" /> {errors.email}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="lh-form-label" htmlFor="p-title">Headline</label>
                    <input id="p-title" type="text" className="lh-form-control" placeholder="e.g. Aspiring Frontend Developer" value={form.title} onChange={update("title")} />
                  </div>
                  <div className="col-12">
                    <label className="lh-form-label" htmlFor="p-bio">Bio</label>
                    <textarea id="p-bio" rows={4} className="lh-form-control" placeholder="Tell us a bit about yourself" value={form.bio} onChange={update("bio")} />
                  </div>
                </div>
                <div className="d-flex gap-2 mt-4">
                  <button type="submit" className="btn-lh btn-lh-primary">Save Changes</button>
                  <button type="button" className="btn-lh btn-lh-ghost" onClick={() => { setEditing(false); setErrors({}); }}>Cancel</button>
                </div>
              </form>
            ) : (
              <div className="row g-4 align-items-center">
                <div className="col-auto">
                  <img src={user.avatar} alt={user.name} className="lh-avatar" style={{ width: 96, height: 96 }} />
                </div>
                <div className="col">
                  <h2 className="h4 mb-1">{user.name}</h2>
                  <p className="mb-2" style={{ color: "var(--lh-primary)", fontSize: "0.9rem" }}>{user.title || "Lifelong Learner"}</p>
                  <p className="mb-2" style={{ fontSize: "0.9rem" }}>{user.bio || "No bio added yet. Click Edit Profile to add one."}</p>
                  <div style={{ fontSize: "0.8rem", color: "var(--lh-text-muted)" }}>
                    <i className="bi bi-envelope me-1" /> {user.email} &nbsp;&middot;&nbsp;
                    <i className="bi bi-calendar3 me-1" /> Joined {formatDate(user.joinedAt)}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="row g-3 mb-4">
            {[
              { label: "Enrolled", value: stats.totalEnrolled, icon: "bi-collection-play" },
              { label: "Completed", value: stats.completed, icon: "bi-check-circle" },
              { label: "Certificates", value: stats.certificates, icon: "bi-patch-check" },
              { label: "Total XP", value: stats.xp, icon: "bi-lightning-charge" },
            ].map((s) => (
              <div className="col-6 col-lg-3" key={s.label}>
                <div className="lh-stat-card h-100">
                  <div className="lh-icon-circle mx-auto mb-2" style={{ width: 46, height: 46, fontSize: "1.1rem" }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <div className="lh-stat-number" style={{ fontSize: "1.5rem" }}>{s.value}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--lh-text-light)" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 mb-0">Recent Achievements</h2>
            <NavLink to="/achievements" style={{ fontSize: "0.85rem", color: "var(--lh-primary)" }}>View all</NavLink>
          </div>
          {recentBadges.length === 0 ? (
            <div className="lh-card p-3 mb-4" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>
              No badges yet — enroll in a course to start earning them.
            </div>
          ) : (
            <div className="row g-3 mb-4">
              {recentBadges.map((b) => (
                <div className="col-6 col-md-4" key={b.id}><AchievementCard badge={b} unlocked /></div>
              ))}
            </div>
          )}

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 mb-0">Certificates</h2>
            <NavLink to="/certificates" style={{ fontSize: "0.85rem", color: "var(--lh-primary)" }}>View all</NavLink>
          </div>
          {certificates.length === 0 ? (
            <div className="lh-card p-3" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>
              No certificates yet — complete a course to earn one.
            </div>
          ) : (
            <div className="row g-3">
              {certificates.slice(0, 3).map((cert) => {
                const course = getCourseById(cert.courseId);
                if (!course) return null;
                return (
                  <div className="col-md-4" key={cert.certId}>
                    <CertificateCard course={course} certificate={cert} onView={() => {}} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
