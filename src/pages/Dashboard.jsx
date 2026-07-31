import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import ProgressCard from "../components/ProgressCard";
import AchievementCard from "../components/AchievementCard";
import CourseCard from "../components/CourseCard";
import { formatDate } from "../utils/formatters";

const QUICK_ACTIONS = [
  { to: "/courses", icon: "bi-search", label: "Browse Courses", color: "var(--lh-primary)" },
  { to: "/my-learning", icon: "bi-play-circle", label: "Continue Learning", color: "var(--lh-secondary)" },
  { to: "/certificates", icon: "bi-patch-check", label: "View Certificates", color: "var(--lh-accent)" },
  { to: "/wishlist", icon: "bi-heart", label: "My Wishlist", color: "var(--lh-danger)" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { enrolledCourses, stats, achievements, badges, recentlyViewedCourses } = useData();

  const inProgress = enrolledCourses.filter((c) => c.enrollment.progress > 0 && c.enrollment.progress < 100);
  const recentBadges = badges.filter((b) => achievements.includes(b.id)).slice(-4);

  const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weekData = [2, 3.5, 1.5, 4, 2.5, 5, stats.hoursLearned > 0 ? 3 : 0];
  const maxWeek = Math.max(...weekData, 1);

  return (
    <div className="container-xl py-4 py-md-5">
      {/* Welcome Banner */}
      <div className="lh-dashboard-banner mb-4">
        <div className="lh-blob-bg lh-float" style={{ width: 220, height: 220, background: "#fff", top: -60, right: -40 }} />
        <div className="row align-items-center position-relative" style={{ zIndex: 1 }}>
          <div className="col-lg-8">
            <h1 className="h3 text-white mb-2">Welcome back, {user.name.split(" ")[0]} 👋</h1>
            <p style={{ color: "rgba(255,255,255,0.85)" }} className="mb-3">
              You've learned {stats.hoursLearned} hours and earned {stats.xp} XP so far. Keep the streak going!
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <span className="lh-badge" style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}>
                <i className="bi bi-fire" /> {stats.streak}-day streak
              </span>
              <span className="lh-badge" style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}>
                <i className="bi bi-lightning-charge" /> {stats.xp} XP
              </span>
              <span className="lh-badge" style={{ background: "rgba(255,255,255,0.18)", color: "#fff" }}>
                <i className="bi bi-award" /> {stats.badgesEarned} badges
              </span>
            </div>
          </div>
          <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
            <NavLink to="/courses" className="btn-lh btn-lh-accent">
              <i className="bi bi-plus-lg" /> Enroll in a new course
            </NavLink>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="row g-3 mb-4">
        {[
          { label: "Enrolled Courses", value: stats.totalEnrolled, icon: "bi-collection-play" },
          { label: "In Progress", value: stats.inProgress, icon: "bi-hourglass-split" },
          { label: "Completed", value: stats.completed, icon: "bi-check-circle" },
          { label: "Certificates", value: stats.certificates, icon: "bi-patch-check" },
        ].map((s) => (
          <div className="col-6 col-lg-3" key={s.label}>
            <div className="lh-stat-card h-100">
              <div className="lh-icon-circle mx-auto mb-2" style={{ width: 48, height: 48, fontSize: "1.2rem" }}>
                <i className={`bi ${s.icon}`} />
              </div>
              <div className="lh-stat-number" style={{ fontSize: "1.7rem" }}>{s.value}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--lh-text-light)" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          {/* Continue learning */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 mb-0">Continue Learning</h2>
            <NavLink to="/my-learning" style={{ fontSize: "0.85rem", color: "var(--lh-primary)" }}>View all</NavLink>
          </div>
          {inProgress.length === 0 ? (
            <div className="lh-card p-4 text-center mb-4">
              <i className="bi bi-emoji-smile" style={{ fontSize: "2rem", color: "var(--lh-text-muted)" }} />
              <p className="mt-2 mb-3" style={{ color: "var(--lh-text-light)" }}>No courses in progress yet. Enroll in a course to get started.</p>
              <NavLink to="/courses" className="btn-lh btn-lh-primary btn-lh-sm">Browse Courses</NavLink>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3 mb-4">
              {inProgress.slice(0, 3).map((c) => <ProgressCard key={c.id} course={c} />)}
            </div>
          )}

          {/* Weekly chart */}
          <div className="lh-card p-4 mb-4">
            <h2 className="h6 mb-4">Weekly learning activity</h2>
            <div className="d-flex align-items-end gap-2" style={{ height: 140 }}>
              {weekData.map((val, i) => (
                <div key={weekLabels[i]} className="flex-fill d-flex flex-column align-items-center justify-content-end h-100">
                  <div
                    className="w-100 bg-gradient-primary"
                    style={{
                      height: `${(val / maxWeek) * 100}%`,
                      borderRadius: 8,
                      minHeight: 6,
                      transition: "height 1s cubic-bezier(0.22,1,0.36,1)",
                    }}
                    title={`${val}h`}
                  />
                  <span className="mt-2" style={{ fontSize: "0.75rem", color: "var(--lh-text-muted)" }}>{weekLabels[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recently viewed */}
          {recentlyViewedCourses.length > 0 && (
            <div>
              <h2 className="h5 mb-3">Recently Viewed</h2>
              <div className="row g-3">
                {recentlyViewedCourses.slice(0, 3).map((c) => (
                  <div className="col-md-4" key={c.id}>
                    <CourseCard course={c} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="col-lg-4">
          {/* Quick actions */}
          <h2 className="h6 mb-3">Quick Actions</h2>
          <div className="d-flex flex-column gap-2 mb-4">
            {QUICK_ACTIONS.map((a) => (
              <NavLink to={a.to} key={a.to} className="lh-quick-action text-decoration-none">
                <span className="lh-icon-circle" style={{ width: 42, height: 42, fontSize: "1.1rem", background: a.color }}>
                  <i className={`bi ${a.icon}`} />
                </span>
                <span className="fw-semibold" style={{ color: "var(--lh-text-dark)", fontSize: "0.9rem" }}>{a.label}</span>
                <i className="bi bi-chevron-right ms-auto" style={{ color: "var(--lh-text-muted)" }} />
              </NavLink>
            ))}
          </div>

          {/* Achievements */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h6 mb-0">Recent Achievements</h2>
            <NavLink to="/achievements" style={{ fontSize: "0.82rem", color: "var(--lh-primary)" }}>View all</NavLink>
          </div>
          {recentBadges.length === 0 ? (
            <div className="lh-card p-3 text-center" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>
              Enroll and complete lessons to start earning badges.
            </div>
          ) : (
            <div className="row g-2">
              {recentBadges.map((b) => (
                <div className="col-6" key={b.id}>
                  <AchievementCard badge={b} unlocked />
                </div>
              ))}
            </div>
          )}

          {/* Upcoming goals */}
          <div className="lh-card p-3 mt-4">
            <h2 className="h6 mb-3"><i className="bi bi-flag me-2" />Upcoming Goal</h2>
            <p style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }} className="mb-2">
              Complete 3 more lessons this week to maintain your streak.
            </p>
            <div className="lh-progress"><div className="lh-progress-bar" style={{ width: "40%" }} /></div>
            <div className="d-flex justify-content-between mt-1" style={{ fontSize: "0.75rem", color: "var(--lh-text-muted)" }}>
              <span>Joined {formatDate(user.joinedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
