import { NavLink } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <NavLink
      to={`/courses?category=${category.id}`}
      className="lh-card lh-card-hover d-flex flex-column align-items-start p-4 text-decoration-none h-100"
    >
      <div className="lh-icon-circle mb-3" style={{ background: category.color }}>
        <i className={`bi ${category.icon}`} />
      </div>
      <h3 className="h6 mb-1">{category.name}</h3>
      <span style={{ fontSize: "0.82rem", color: "var(--lh-text-light)" }}>{category.count} courses</span>
    </NavLink>
  );
}
