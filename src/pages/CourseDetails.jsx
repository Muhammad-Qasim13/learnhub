import { useState, useEffect } from "react";
import { useParams, NavLink, useNavigate } from "react-router-dom";
import StarRating from "../components/StarRating";
import CourseCard from "../components/CourseCard";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { getCourseById, getInstructorById, getRelatedCourses } from "../data/courses";
import { courseReviews, ratingBreakdown } from "../data/content";
import { formatPrice, formatNumber, timeAgo } from "../utils/formatters";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = getCourseById(id);
  const { isAuthenticated, user } = useAuth();
  const { isEnrolled, enroll, isWishlisted, toggleWishlist, trackRecentlyViewed, getEnrollment, updateProgress, submitReview, getMyReview } = useData();
  const [activeTab, setActiveTab] = useState("overview");
  const [openModule, setOpenModule] = useState(0);
  const [reviewDraft, setReviewDraft] = useState({ rating: 0, hoverRating: 0, comment: "" });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (course) trackRecentlyViewed(course.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!course) {
    return (
      <div className="container-xl py-5 text-center">
        <h2>Course not found</h2>
        <NavLink to="/courses" className="btn-lh btn-lh-primary mt-3">Back to courses</NavLink>
      </div>
    );
  }

  const instructor = getInstructorById(course.instructorId);
  const related = getRelatedCourses(course);
  const reviews = courseReviews(course.id);
  const enrolled = isEnrolled(course.id);
  const wishlisted = isWishlisted(course.id);
  const enrollment = getEnrollment(course.id);
  const myReview = getMyReview(course.id);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (reviewDraft.rating === 0) return;
    submitReview(course.id, reviewDraft.rating, reviewDraft.comment.trim());
    setReviewDraft({ rating: 0, hoverRating: 0, comment: "" });
  };

  const handleEnroll = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    enroll(course.id);
  };

  const handleWishlist = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    toggleWishlist(course.id);
  };

  const simulateLesson = () => {
    const next = Math.min(100, (enrollment?.progress || 0) + 20);
    updateProgress(course.id, next, `lesson-${Date.now()}`);
  };

  return (
    <div>
      {/* Banner */}
      <section className="lh-hero" style={{ padding: "130px 0 60px" }}>
        <div className="container-xl lh-hero-content">
          <div className="row g-4">
            <div className="col-lg-8">
              <nav style={{ fontSize: "0.82rem" }} className="mb-3 text-white-50">
                <NavLink to="/courses" className="text-white-50">Courses</NavLink> / {course.title}
              </nav>
              {course.bestseller && <span className="lh-hero-eyebrow"><i className="bi bi-fire" /> Bestseller</span>}
              <h1 className="lh-hero-title" style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)" }}>{course.title}</h1>
              <p className="lh-hero-subtitle">{course.subtitle}</p>
              <div className="d-flex flex-wrap align-items-center gap-3 text-white">
                <StarRating rating={course.rating} reviews={course.reviewsCount} />
                <span><i className="bi bi-people me-1" />{formatNumber(course.students)} students</span>
                <span><i className="bi bi-clock me-1" />{course.duration}</span>
                <span><i className="bi bi-bar-chart me-1" />{course.difficulty}</span>
              </div>
              {instructor && (
                <div className="d-flex align-items-center gap-2 mt-3">
                  <img src={instructor.avatar} alt={instructor.name} className="lh-avatar" style={{ width: 36, height: 36 }} />
                  <span className="text-white">Created by <strong>{instructor.name}</strong></span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container-xl py-5">
        <div className="row g-5">
          <div className="col-lg-8">
            {/* Tabs */}
            <div className="d-flex gap-2 mb-4 flex-wrap">
              {[
                { id: "overview", label: "Overview" },
                { id: "curriculum", label: "Curriculum" },
                { id: "instructor", label: "Instructor" },
                { id: "reviews", label: "Reviews" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`btn-lh btn-lh-sm ${activeTab === tab.id ? "btn-lh-primary" : "btn-lh-ghost"}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "overview" && (
              <div>
                <h2 className="h4 mb-3">About this course</h2>
                <p style={{ fontSize: "0.95rem" }}>{course.description}</p>

                <h2 className="h4 mt-5 mb-3">What you'll learn</h2>
                <div className="row g-2">
                  {course.outcomes.map((o) => (
                    <div className="col-md-6" key={o}>
                      <div className="d-flex gap-2 align-items-start">
                        <i className="bi bi-check-circle-fill" style={{ color: "var(--lh-success)" }} />
                        <span style={{ fontSize: "0.9rem" }}>{o}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <h2 className="h4 mt-5 mb-3">Requirements</h2>
                <ul style={{ fontSize: "0.9rem" }}>
                  {course.requirements.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            )}

            {activeTab === "curriculum" && (
              <div>
                <h2 className="h4 mb-3">Course content</h2>
                <p style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }} className="mb-3">
                  {course.curriculum.length} sections &middot; {course.lessons} lessons &middot; {course.duration} total
                </p>
                <div className="d-flex flex-column gap-2">
                  {course.curriculum.map((mod, i) => {
                    const open = openModule === i;
                    return (
                      <div key={mod.title} className="lh-card overflow-hidden">
                        <button
                          type="button"
                          className="d-flex justify-content-between align-items-center w-100 p-3 border-0 bg-transparent text-start"
                          onClick={() => setOpenModule(open ? -1 : i)}
                        >
                          <span className="fw-semibold" style={{ fontSize: "0.92rem" }}>
                            <i className={`bi ${open ? "bi-folder2-open" : "bi-folder2"} me-2`} />
                            {mod.title}
                          </span>
                          <span style={{ fontSize: "0.8rem", color: "var(--lh-text-light)" }}>{mod.lessons} lessons &middot; {mod.duration}</span>
                        </button>
                        {open && (
                          <div className="px-3 pb-3">
                            {Array.from({ length: Math.min(mod.lessons, 5) }).map((_, li) => (
                              <div key={li} className="d-flex align-items-center gap-2 py-2 border-top" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>
                                <i className="bi bi-play-circle" /> Lesson {li + 1}: {mod.title} fundamentals
                              </div>
                            ))}
                            {mod.lessons > 5 && (
                              <div className="pt-2" style={{ fontSize: "0.8rem", color: "var(--lh-text-muted)" }}>
                                + {mod.lessons - 5} more lessons
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === "instructor" && instructor && (
              <div className="lh-card p-4">
                <div className="d-flex gap-3 align-items-center mb-3">
                  <img src={instructor.avatar} alt={instructor.name} className="lh-avatar" style={{ width: 76, height: 76 }} />
                  <div>
                    <h2 className="h5 mb-1">{instructor.name}</h2>
                    <p className="mb-1" style={{ color: "var(--lh-primary)", fontSize: "0.88rem" }}>{instructor.title}</p>
                    <StarRating rating={instructor.rating} />
                  </div>
                </div>
                <div className="d-flex gap-4 mb-3" style={{ fontSize: "0.85rem", color: "var(--lh-text-light)" }}>
                  <span><i className="bi bi-people me-1" />{formatNumber(instructor.students)} students</span>
                  <span><i className="bi bi-collection-play me-1" />{instructor.courses} courses</span>
                </div>
                <p style={{ fontSize: "0.92rem" }}>{instructor.bio}</p>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <div className="lh-card p-4 mb-4">
                  <div className="row align-items-center">
                    <div className="col-sm-4 text-center border-end">
                      <div className="lh-stat-number" style={{ fontSize: "2.6rem" }}>{course.rating}</div>
                      <StarRating rating={course.rating} showValue={false} />
                      <div style={{ fontSize: "0.8rem", color: "var(--lh-text-light)" }} className="mt-1">{course.reviewsCount.toLocaleString()} reviews</div>
                    </div>
                    <div className="col-sm-8">
                      {Object.entries(ratingBreakdown).reverse().map(([star, pct]) => (
                        <div key={star} className="d-flex align-items-center gap-2 mb-1">
                          <span style={{ fontSize: "0.8rem", width: 40 }}>{star} star</span>
                          <div className="lh-progress flex-fill"><div className="lh-progress-bar" style={{ width: `${pct}%`, background: "var(--lh-accent)" }} /></div>
                          <span style={{ fontSize: "0.78rem", width: 32, color: "var(--lh-text-light)" }}>{pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {enrolled && (
                  <div className="lh-card p-4 mb-4">
                    <h3 className="h6 mb-3">{myReview ? "Your review" : "Write a review"}</h3>
                    {myReview ? (
                      <div className="d-flex gap-3">
                        <img src={user.avatar} alt={user.name} className="lh-avatar" style={{ width: 42, height: 42 }} />
                        <div>
                          <div className="fw-semibold" style={{ fontSize: "0.9rem" }}>{user.name}</div>
                          <StarRating rating={myReview.rating} showValue={false} />
                          {myReview.comment && <p className="mt-2 mb-0" style={{ fontSize: "0.88rem" }}>{myReview.comment}</p>}
                          <div style={{ fontSize: "0.75rem", color: "var(--lh-text-muted)" }} className="mt-1">{timeAgo(myReview.createdAt)}</div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmitReview}>
                        <div className="mb-3">
                          <span className="d-inline-flex gap-1" style={{ fontSize: "1.5rem", cursor: "pointer" }}>
                            {Array.from({ length: 5 }).map((_, i) => {
                              const value = i + 1;
                              const active = value <= (reviewDraft.hoverRating || reviewDraft.rating);
                              return (
                                <i
                                  key={value}
                                  className={`bi ${active ? "bi-star-fill" : "bi-star"}`}
                                  style={{ color: active ? "var(--lh-accent)" : "var(--lh-border)" }}
                                  onMouseEnter={() => setReviewDraft((d) => ({ ...d, hoverRating: value }))}
                                  onMouseLeave={() => setReviewDraft((d) => ({ ...d, hoverRating: 0 }))}
                                  onClick={() => setReviewDraft((d) => ({ ...d, rating: value }))}
                                />
                              );
                            })}
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          className="lh-form-control mb-3"
                          placeholder="Share your experience with this course (optional)"
                          value={reviewDraft.comment}
                          onChange={(e) => setReviewDraft((d) => ({ ...d, comment: e.target.value }))}
                        />
                        <button type="submit" className="btn-lh btn-lh-primary btn-lh-sm" disabled={reviewDraft.rating === 0}>
                          <i className="bi bi-send" /> Submit Review
                        </button>
                      </form>
                    )}
                  </div>
                )}
                <div className="d-flex flex-column gap-3">
                  {reviews.map((r) => (
                    <div key={r.id} className="lh-card p-3">
                      <div className="d-flex gap-3">
                        <img src={r.avatar} alt={r.name} className="lh-avatar" style={{ width: 42, height: 42 }} />
                        <div>
                          <div className="fw-semibold" style={{ fontSize: "0.9rem" }}>{r.name}</div>
                          <StarRating rating={r.rating} showValue={false} />
                          <p className="mt-2 mb-0" style={{ fontSize: "0.88rem" }}>{r.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="lh-card p-4" style={{ position: "sticky", top: "calc(var(--lh-navbar-height) + 20px)" }}>
              <img src={course.image} alt={course.title} style={{ borderRadius: 14, width: "100%", height: 180, objectFit: "cover" }} className="mb-3" />
              <div className="d-flex align-items-baseline gap-2 mb-3">
                <span className="fw-bold" style={{ fontSize: "1.8rem", color: "var(--lh-primary)" }}>{formatPrice(course.price)}</span>
                {course.oldPrice && <span className="text-decoration-line-through" style={{ color: "var(--lh-text-muted)" }}>{formatPrice(course.oldPrice)}</span>}
              </div>

              {enrolled ? (
                <>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-1" style={{ fontSize: "0.82rem" }}>
                      <span>Your progress</span>
                      <span>{Math.round(enrollment?.progress || 0)}%</span>
                    </div>
                    <div className="lh-progress"><div className="lh-progress-bar" style={{ width: `${enrollment?.progress || 0}%` }} /></div>
                  </div>
                  <button type="button" className="btn-lh btn-lh-primary btn-lh-block mb-2" onClick={simulateLesson}>
                    <i className="bi bi-play-fill" /> {enrollment?.progress >= 100 ? "Review Course" : "Continue Learning"}
                  </button>
                  <NavLink to="/my-learning" className="btn-lh btn-lh-outline btn-lh-block">Go to My Learning</NavLink>
                </>
              ) : (
                <button type="button" className="btn-lh btn-lh-primary btn-lh-block mb-2" onClick={handleEnroll}>
                  <i className="bi bi-bag-check" /> Enroll Now
                </button>
              )}
              <button type="button" className={`btn-lh btn-lh-block ${wishlisted ? "btn-lh-accent" : "btn-lh-ghost"}`} onClick={handleWishlist}>
                <i className={`bi ${wishlisted ? "bi-heart-fill" : "bi-heart"}`} /> {wishlisted ? "In Wishlist" : "Add to Wishlist"}
              </button>

              <hr />
              <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: "0.86rem" }}>
                <li><i className="bi bi-collection-play me-2" />{course.lessons} lessons</li>
                <li><i className="bi bi-clock me-2" />{course.duration} total</li>
                <li><i className="bi bi-bar-chart me-2" />{course.difficulty} level</li>
                <li><i className="bi bi-infinity me-2" />Lifetime access</li>
                <li><i className="bi bi-patch-check me-2" />Certificate on completion</li>
              </ul>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-5 pt-4">
            <h2 className="h4 mb-4">Related courses</h2>
            <div className="row g-4">
              {related.map((c) => (
                <div className="col-md-6 col-lg-3" key={c.id}>
                  <CourseCard course={c} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
