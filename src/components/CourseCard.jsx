import { NavLink, useNavigate } from "react-router-dom";
import StarRating from "./StarRating";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { getInstructorById } from "../data/courses";
import { formatPrice, formatNumber } from "../utils/formatters";

export default function CourseCard({ course, layout = "grid" }) {
  const { isWishlisted, toggleWishlist, isEnrolled } = useData();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const instructor = getInstructorById(course.instructorId);
  const wishlisted = isWishlisted(course.id);
  const enrolled = isEnrolled(course.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    toggleWishlist(course.id);
  };

  if (layout === "list") {
    return (
      <NavLink to={`/courses/${course.id}`} className="lh-card lh-card-hover d-flex flex-column flex-sm-row text-decoration-none mb-3">
        <div className="lh-card-img-wrap" style={{ width: "100%", maxWidth: 260, minHeight: 160 }}>
          <img src={course.image} alt={course.title} loading="lazy" />
        </div>
        <div className="p-3 flex-fill d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start gap-2">
            <div>
              <span className="lh-badge lh-badge-primary mb-2">{course.difficulty}</span>
              <h3 className="h6 mb-1">{course.title}</h3>
            </div>
            <button type="button" className={`btn-lh-icon flex-shrink-0 ${wishlisted ? "active" : ""}`} onClick={handleWishlist} aria-label="Toggle wishlist">
              <i className={`bi ${wishlisted ? "bi-heart-fill" : "bi-heart"}`} />
            </button>
          </div>
          <p className="mb-2" style={{ fontSize: "0.88rem" }}>{course.subtitle}</p>
          <div className="d-flex align-items-center gap-2 mb-2" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>
            {instructor && <span>{instructor.name}</span>}
            <span>&middot;</span>
            <StarRating rating={course.rating} reviews={course.reviewsCount} />
          </div>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <span className="fw-bold" style={{ color: "var(--lh-primary)", fontSize: "1.1rem" }}>{formatPrice(course.price)}</span>
            {enrolled ? (
              <span className="lh-badge lh-badge-success"><i className="bi bi-check-circle" /> Enrolled</span>
            ) : (
              <span className="btn-lh btn-lh-outline btn-lh-sm">View Course</span>
            )}
          </div>
        </div>
      </NavLink>
    );
  }

  return (
    <NavLink to={`/courses/${course.id}`} className="lh-card lh-card-hover d-flex flex-column h-100 text-decoration-none">
      <div className="lh-card-img-wrap" style={{ height: 170 }}>
        <img src={course.image} alt={course.title} loading="lazy" />
        <div className="position-absolute top-0 start-0 p-2 d-flex gap-2">
          {course.bestseller && <span className="lh-badge lh-badge-accent">Bestseller</span>}
        </div>
        <button
          type="button"
          className={`btn-lh-icon position-absolute top-0 end-0 m-2 ${wishlisted ? "active" : ""}`}
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
        >
          <i className={`bi ${wishlisted ? "bi-heart-fill" : "bi-heart"}`} />
        </button>
      </div>
      <div className="p-3 d-flex flex-column flex-fill">
        <span className="lh-badge lh-badge-primary mb-2 align-self-start">{course.difficulty}</span>
        <h3 className="h6 mb-1" style={{ minHeight: 44 }}>{course.title}</h3>
        {instructor && <div style={{ fontSize: "0.82rem", color: "var(--lh-text-light)" }} className="mb-2">by {instructor.name}</div>}
        <StarRating rating={course.rating} reviews={course.reviewsCount} />
        <div className="d-flex align-items-center gap-3 mt-2" style={{ fontSize: "0.78rem", color: "var(--lh-text-muted)" }}>
          <span><i className="bi bi-people me-1" />{formatNumber(course.students)}</span>
          <span><i className="bi bi-clock me-1" />{course.duration}</span>
        </div>
        <div className="mt-auto pt-3 d-flex justify-content-between align-items-center border-top mt-3">
          <div>
            <span className="fw-bold" style={{ color: "var(--lh-primary)", fontSize: "1.1rem" }}>{formatPrice(course.price)}</span>
            {course.oldPrice && <span className="text-decoration-line-through ms-2" style={{ color: "var(--lh-text-muted)", fontSize: "0.82rem" }}>{formatPrice(course.oldPrice)}</span>}
          </div>
          {enrolled && <span className="lh-badge lh-badge-success"><i className="bi bi-check-circle" /></span>}
        </div>
      </div>
    </NavLink>
  );
}
