import StarRating from "./StarRating";
import { formatNumber } from "../utils/formatters";

export default function InstructorCard({ instructor }) {
  return (
    <div className="lh-card lh-card-hover text-center p-4 h-100">
      <img
        src={instructor.avatar}
        alt={instructor.name}
        className="lh-avatar mx-auto mb-3"
        style={{ width: 88, height: 88 }}
      />
      <h3 className="h6 mb-1">{instructor.name}</h3>
      <p className="mb-2" style={{ fontSize: "0.85rem", color: "var(--lh-primary)" }}>{instructor.title}</p>
      <div className="d-flex justify-content-center mb-2">
        <StarRating rating={instructor.rating} />
      </div>
      <div className="d-flex justify-content-center gap-3" style={{ fontSize: "0.78rem", color: "var(--lh-text-muted)" }}>
        <span>{formatNumber(instructor.students)} students</span>
        <span>{instructor.courses} courses</span>
      </div>
    </div>
  );
}
