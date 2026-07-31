import { useState, useMemo } from "react";
import { NavLink } from "react-router-dom";
import { useData } from "../context/DataContext";
import { getInstructorById } from "../data/courses";
import { formatDate } from "../utils/formatters";

const TABS = [
  { id: "all", label: "All" },
  { id: "in-progress", label: "In Progress" },
  { id: "completed", label: "Completed" },
];

export default function MyLearning() {
  const { enrolledCourses, updateProgress, unenroll } = useData();
  const [tab, setTab] = useState("all");
  const [confirmRemove, setConfirmRemove] = useState(null);

  const filtered = useMemo(() => {
    if (tab === "in-progress") return enrolledCourses.filter((c) => c.enrollment.progress > 0 && c.enrollment.progress < 100);
    if (tab === "completed") return enrolledCourses.filter((c) => c.enrollment.progress >= 100);
    return enrolledCourses;
  }, [enrolledCourses, tab]);

  const simulateLesson = (courseId, currentProgress) => {
    updateProgress(courseId, Math.min(100, currentProgress + 20), `lesson-${Date.now()}`);
  };

  return (
    <div className="container-xl py-4 py-md-5">
      <div className="mb-4">
        <h1 className="section-title mb-2">My Learning</h1>
        <p className="section-subtitle">Track progress, mark lessons complete, and jump back into your courses.</p>
      </div>

      <div className="d-flex gap-2 mb-4 flex-wrap">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`btn-lh btn-lh-sm ${tab === t.id ? "btn-lh-primary" : "btn-lh-ghost"}`}
            onClick={() => setTab(t.id)}
          >
            {t.label} ({t.id === "all" ? enrolledCourses.length : t.id === "in-progress" ? enrolledCourses.filter((c) => c.enrollment.progress > 0 && c.enrollment.progress < 100).length : enrolledCourses.filter((c) => c.enrollment.progress >= 100).length})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="lh-card p-5 text-center">
          <i className="bi bi-collection-play" style={{ fontSize: "2.6rem", color: "var(--lh-text-muted)" }} />
          <h3 className="h5 mt-3">Nothing here yet</h3>
          <p style={{ color: "var(--lh-text-light)" }}>
            {tab === "all" ? "You haven't enrolled in any courses yet." : "No courses in this category yet."}
          </p>
          <NavLink to="/courses" className="btn-lh btn-lh-primary">Browse Courses</NavLink>
        </div>
      ) : (
        <div className="row g-4">
          {filtered.map((course) => {
            const instructor = getInstructorById(course.instructorId);
            const progress = course.enrollment.progress;
            return (
              <div className="col-lg-6" key={course.id}>
                <div className="lh-card p-3 h-100 d-flex flex-column">
                  <div className="d-flex gap-3">
                    <img src={course.image} alt={course.title} style={{ width: 96, height: 96, borderRadius: 14, objectFit: "cover", flexShrink: 0 }} />
                    <div className="flex-fill" style={{ minWidth: 0 }}>
                      <span className={`lh-badge ${progress >= 100 ? "lh-badge-success" : "lh-badge-primary"} mb-2`}>
                        {progress >= 100 ? "Completed" : "In Progress"}
                      </span>
                      <h3 className="h6 mb-1 text-truncate">{course.title}</h3>
                      {instructor && <div style={{ fontSize: "0.8rem", color: "var(--lh-text-light)" }}>{instructor.name}</div>}
                      <div style={{ fontSize: "0.76rem", color: "var(--lh-text-muted)" }} className="mt-1">
                        Enrolled {formatDate(course.enrollment.enrolledAt)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="d-flex justify-content-between mb-1" style={{ fontSize: "0.8rem" }}>
                      <span>{course.enrollment.completedLessons.length} of {course.lessons} lessons</span>
                      <span className="fw-semibold">{Math.round(progress)}%</span>
                    </div>
                    <div className="lh-progress"><div className="lh-progress-bar" style={{ width: `${progress}%` }} /></div>
                  </div>

                  <div className="d-flex gap-2 mt-3 mt-auto pt-2">
                    <NavLink to={`/courses/${course.id}`} className="btn-lh btn-lh-primary btn-lh-sm flex-fill">
                      <i className="bi bi-play-fill" /> {progress > 0 ? "Continue" : "Start"}
                    </NavLink>
                    <button
                      type="button"
                      className="btn-lh btn-lh-ghost btn-lh-sm"
                      onClick={() => simulateLesson(course.id, progress)}
                      disabled={progress >= 100}
                      title="Mark next lesson complete"
                    >
                      <i className="bi bi-check2-square" />
                    </button>
                    <button
                      type="button"
                      className="btn-lh-icon"
                      onClick={() => setConfirmRemove(course)}
                      aria-label="Remove enrollment"
                    >
                      <i className="bi bi-trash" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {confirmRemove && (
        <div className="lh-modal-backdrop" onMouseDown={() => setConfirmRemove(null)}>
          <div className="lh-modal" style={{ maxWidth: 400 }} onMouseDown={(e) => e.stopPropagation()}>
            <h3 className="h5 mb-2">Remove from My Learning?</h3>
            <p style={{ fontSize: "0.9rem", color: "var(--lh-text-light)" }}>
              This will remove "{confirmRemove.title}" and your progress on it. You can re-enroll anytime.
            </p>
            <div className="d-flex gap-2 mt-3">
              <button type="button" className="btn-lh btn-lh-ghost flex-fill" onClick={() => setConfirmRemove(null)}>Cancel</button>
              <button
                type="button"
                className="btn-lh btn-lh-primary flex-fill"
                style={{ background: "var(--lh-danger)", boxShadow: "none" }}
                onClick={() => { unenroll(confirmRemove.id); setConfirmRemove(null); }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
