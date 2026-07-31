import { NavLink } from "react-router-dom";
import { getInstructorById } from "../data/courses";

export default function ProgressCard({ course, compact = false }) {
  const instructor = getInstructorById(course.instructorId);
  const progress = course.enrollment?.progress ?? 0;

  return (
    <div className="lh-card p-3 d-flex gap-3 align-items-center lh-hover-lift">
      <img
        src={course.image}
        alt={course.title}
        style={{ width: compact ? 64 : 84, height: compact ? 64 : 84, borderRadius: 12, objectFit: "cover", flexShrink: 0 }}
      />
      <div className="flex-fill" style={{ minWidth: 0 }}>
        <h4 className="h6 mb-1 text-truncate">{course.title}</h4>
        {instructor && <div style={{ fontSize: "0.78rem", color: "var(--lh-text-light)" }} className="mb-2">{instructor.name}</div>}
        <div className="d-flex align-items-center gap-2">
          <div className="lh-progress flex-fill">
            <div className="lh-progress-bar" style={{ width: `${progress}%` }} />
          </div>
          <span style={{ fontSize: "0.78rem", color: "var(--lh-text-light)" }}>{Math.round(progress)}%</span>
        </div>
      </div>
      <NavLink to={`/courses/${course.id}`} className="btn-lh btn-lh-primary btn-lh-sm flex-shrink-0">
        {progress > 0 ? "Continue" : "Start"}
      </NavLink>
    </div>
  );
}
