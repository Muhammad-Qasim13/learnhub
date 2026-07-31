import { useData } from "../context/DataContext";
import AchievementCard from "../components/AchievementCard";

export default function Achievements() {
  const { badges, achievements, stats } = useData();

  const summary = [
    { label: "Total XP", value: stats.xp, icon: "bi-lightning-charge-fill", color: "var(--lh-gradient-accent)" },
    { label: "Learning Streak", value: `${stats.streak} days`, icon: "bi-fire", color: "linear-gradient(135deg,#f97316,#ef4444)" },
    { label: "Courses Completed", value: stats.completed, icon: "bi-mortarboard-fill", color: "var(--lh-gradient-primary)" },
    { label: "Certificates Earned", value: stats.certificates, icon: "bi-patch-check-fill", color: "linear-gradient(135deg,#10b981,#0ea5e9)" },
  ];

  return (
    <div className="container-xl py-4 py-md-5">
      <div className="mb-4">
        <h1 className="section-title mb-2">Achievements</h1>
        <p className="section-subtitle">Earn badges and XP as you learn. Complete courses and keep your streak alive to unlock more.</p>
      </div>

      <div className="row g-3 mb-5">
        {summary.map((s) => (
          <div className="col-6 col-lg-3" key={s.label}>
            <div className="lh-stat-card h-100">
              <div className="lh-icon-circle mx-auto mb-2" style={{ background: s.color, width: 52, height: 52, fontSize: "1.3rem" }}>
                <i className={`bi ${s.icon}`} />
              </div>
              <div className="lh-stat-number" style={{ fontSize: "1.6rem" }}>{s.value}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--lh-text-light)" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 mb-0">All Badges</h2>
        <span style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>{achievements.length} of {badges.length} unlocked</span>
      </div>
      <div className="row g-3 g-md-4">
        {badges.map((badge) => (
          <div className="col-6 col-md-4 col-lg-3" key={badge.id}>
            <AchievementCard badge={badge} unlocked={achievements.includes(badge.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
