export function Loader({ label = "Loading..." }) {
  return (
    <div className="lh-loader-wrap flex-column gap-3">
      <div className="lh-spinner" role="status" aria-label={label} />
      <span style={{ color: "var(--lh-text-light)", fontSize: "0.9rem" }}>{label}</span>
    </div>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="lh-card h-100">
      <div className="lh-skeleton" style={{ height: 170 }} />
      <div className="p-3">
        <div className="lh-skeleton mb-2" style={{ height: 18, width: "40%" }} />
        <div className="lh-skeleton mb-2" style={{ height: 16, width: "90%" }} />
        <div className="lh-skeleton mb-3" style={{ height: 16, width: "60%" }} />
        <div className="lh-skeleton" style={{ height: 20, width: "50%" }} />
      </div>
    </div>
  );
}

export default Loader;
