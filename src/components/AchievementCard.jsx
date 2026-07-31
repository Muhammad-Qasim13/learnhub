export default function AchievementCard({ badge, unlocked }) {
  return (
    <div className={`lh-card p-4 text-center h-100 ${unlocked ? "lh-hover-lift" : ""}`} style={{ opacity: unlocked ? 1 : 0.5 }}>
      <div
        className="lh-icon-circle mx-auto mb-3"
        style={{
          background: unlocked ? "var(--lh-gradient-accent)" : "var(--lh-bg-alt)",
          color: unlocked ? "#fff" : "var(--lh-text-muted)",
          width: 64,
          height: 64,
          fontSize: "1.8rem",
        }}
      >
        <i className={`bi ${badge.icon}`} />
      </div>
      <h3 className="h6 mb-1">{badge.name}</h3>
      <p style={{ fontSize: "0.82rem" }} className="mb-2">{badge.desc}</p>
      <span className={`lh-badge ${unlocked ? "lh-badge-accent" : "lh-badge-primary"}`}>
        {unlocked ? `+${badge.xp} XP earned` : `${badge.xp} XP locked`}
      </span>
    </div>
  );
}
