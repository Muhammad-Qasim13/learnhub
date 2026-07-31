import { NavLink } from "react-router-dom";
import { useData } from "../context/DataContext";
import CourseCard from "../components/CourseCard";

export default function Wishlist() {
  const { wishlistedCourses } = useData();

  return (
    <div className="container-xl py-4 py-md-5">
      <div className="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
        <div>
          <h1 className="section-title mb-2">My Wishlist</h1>
          <p className="section-subtitle mb-0">Courses you've saved for later. {wishlistedCourses.length} saved.</p>
        </div>
        <NavLink to="/courses" className="btn-lh btn-lh-outline">Browse more courses</NavLink>
      </div>

      {wishlistedCourses.length === 0 ? (
        <div className="lh-card p-5 text-center">
          <i className="bi bi-heart" style={{ fontSize: "2.6rem", color: "var(--lh-text-muted)" }} />
          <h3 className="h5 mt-3">Your wishlist is empty</h3>
          <p style={{ color: "var(--lh-text-light)" }}>Tap the heart icon on any course to save it here.</p>
          <NavLink to="/courses" className="btn-lh btn-lh-primary">Browse Courses</NavLink>
        </div>
      ) : (
        <div className="row g-4">
          {wishlistedCourses.map((course) => (
            <div className="col-md-6 col-lg-4" key={course.id}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
