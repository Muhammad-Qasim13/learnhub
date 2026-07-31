import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import FilterPanel from "../components/FilterPanel";
import SearchBar from "../components/SearchBar";
import { CourseCardSkeleton } from "../components/Loader";
import { courses } from "../data/courses";

const PAGE_SIZE = 9;

const EMPTY_FILTERS = { categories: [], difficulties: [], prices: [], durations: [], ratings: [] };

const matchesPrice = (course, priceIds) => {
  if (priceIds.length === 0) return true;
  return priceIds.some((id) => {
    if (id === "under-5000") return course.price < 5000;
    if (id === "5000-9000") return course.price >= 5000 && course.price <= 9000;
    if (id === "over-9000") return course.price > 9000;
    return true;
  });
};

const matchesDuration = (course, durationIds) => {
  if (durationIds.length === 0) return true;
  const hoursMatch = course.duration.match(/(\d+)h/);
  const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
  return durationIds.some((id) => {
    if (id === "short") return hours <= 15;
    if (id === "medium") return hours > 15 && hours <= 35;
    if (id === "long") return hours > 35;
    return true;
  });
};

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [filters, setFilters] = useState({
    ...EMPTY_FILTERS,
    categories: searchParams.get("category") ? [searchParams.get("category")] : [],
  });
  const [sortBy, setSortBy] = useState("newest");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [query, filters, sortBy]);

  useEffect(() => {
    const params = {};
    if (query) params.q = query;
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const filtered = useMemo(() => {
    let result = courses.filter((course) => {
      const matchesQuery =
        !query ||
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.subtitle.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = filters.categories.length === 0 || filters.categories.includes(course.category);
      const matchesDifficulty = filters.difficulties.length === 0 || filters.difficulties.includes(course.difficulty);
      const matchesRating = filters.ratings.length === 0 || filters.ratings.some((r) => course.rating >= r);
      return (
        matchesQuery &&
        matchesCategory &&
        matchesDifficulty &&
        matchesRating &&
        matchesPrice(course, filters.prices) &&
        matchesDuration(course, filters.durations)
      );
    });

    switch (sortBy) {
      case "popularity":
        result = [...result].sort((a, b) => b.students - a.students);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "price-low":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "alphabetical":
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        result = [...result].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return result;
  }, [query, filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetFilters = () => setFilters(EMPTY_FILTERS);

  return (
    <div className="container-xl py-4 py-md-5">
      <div className="mb-4">
        <h1 className="section-title mb-2">Explore Courses</h1>
        <p className="section-subtitle">Find the right course from our catalog of {courses.length}+ expert-led programs.</p>
      </div>

      <div className="row g-2 mb-4">
        <div className="col-12 col-lg-8">
          <SearchBar value={query} onChange={setQuery} size="lg" />
        </div>
        <div className="col-6 col-lg-2">
          <select className="lh-form-control h-100" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort courses">
            <option value="newest">Newest</option>
            <option value="popularity">Popularity</option>
            <option value="rating">Rating</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>
        <div className="col-6 col-lg-2 d-flex gap-2">
          <button
            type="button"
            className={`btn-lh-icon flex-fill ${view === "grid" ? "active" : ""}`}
            onClick={() => setView("grid")}
            aria-label="Grid view"
          >
            <i className="bi bi-grid-3x3-gap" />
          </button>
          <button
            type="button"
            className={`btn-lh-icon flex-fill ${view === "list" ? "active" : ""}`}
            onClick={() => setView("list")}
            aria-label="List view"
          >
            <i className="bi bi-list-ul" />
          </button>
          <button
            type="button"
            className="btn-lh-icon d-lg-none"
            onClick={() => setShowFiltersMobile(true)}
            aria-label="Show filters"
          >
            <i className="bi bi-sliders" />
          </button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-3 d-none d-lg-block">
          <FilterPanel filters={filters} setFilters={setFilters} onReset={resetFilters} resultsCount={filtered.length} />
        </div>

        {showFiltersMobile && (
          <div className="lh-modal-backdrop d-lg-none" onMouseDown={() => setShowFiltersMobile(false)}>
            <div className="lh-modal" style={{ maxWidth: 380 }} onMouseDown={(e) => e.stopPropagation()}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="h5 mb-0">Filters</h3>
                <button type="button" className="btn-lh-icon" onClick={() => setShowFiltersMobile(false)} aria-label="Close filters">
                  <i className="bi bi-x-lg" />
                </button>
              </div>
              <FilterPanel filters={filters} setFilters={setFilters} onReset={resetFilters} resultsCount={filtered.length} />
            </div>
          </div>
        )}

        <div className="col-lg-9">
          {loading ? (
            <div className="row g-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div className="col-md-6 col-lg-4" key={i}>
                  <CourseCardSkeleton />
                </div>
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-search" style={{ fontSize: "2.5rem", color: "var(--lh-text-muted)" }} />
              <h3 className="h5 mt-3">No courses match your filters</h3>
              <p style={{ color: "var(--lh-text-light)" }}>Try adjusting your search or resetting filters.</p>
              <button type="button" className="btn-lh btn-lh-primary" onClick={() => { resetFilters(); setQuery(""); }}>
                Clear all filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="row g-4">
              {paginated.map((course) => (
                <div className="col-md-6 col-lg-4" key={course.id}>
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          ) : (
            <div>
              {paginated.map((course) => (
                <CourseCard course={course} layout="list" key={course.id} />
              ))}
            </div>
          )}

          {!loading && totalPages > 1 && (
            <nav className="d-flex justify-content-center gap-2 mt-5" aria-label="Pagination">
              <button
                type="button"
                className="btn-lh-icon"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                <i className="bi bi-chevron-left" />
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`btn-lh-icon ${page === i + 1 ? "active" : ""}`}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                className="btn-lh-icon"
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
              >
                <i className="bi bi-chevron-right" />
              </button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
