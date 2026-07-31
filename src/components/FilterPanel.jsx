import { categories } from "../data/courses";

const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const DURATIONS = [
  { id: "short", label: "0-15 hours" },
  { id: "medium", label: "15-35 hours" },
  { id: "long", label: "35+ hours" },
];
const PRICES = [
  { id: "under-5000", label: "Under Rs. 5,000" },
  { id: "5000-9000", label: "Rs. 5,000 - Rs. 9,000" },
  { id: "over-9000", label: "Rs. 9,000+" },
];
const RATINGS = [4.5, 4.0, 3.5];

export default function FilterPanel({ filters, setFilters, onReset, resultsCount }) {
  const toggleInArray = (key, value) => {
    setFilters((prev) => {
      const arr = prev[key];
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...prev, [key]: next };
    });
  };

  return (
    <div className="lh-card p-3 p-lg-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="h6 mb-0">Filters</h3>
        <button type="button" className="btn-lh btn-lh-ghost btn-lh-sm" onClick={onReset}>
          Reset
        </button>
      </div>
      <div style={{ fontSize: "0.82rem", color: "var(--lh-text-light)" }} className="mb-3">
        {resultsCount} course{resultsCount !== 1 ? "s" : ""} found
      </div>

      <FilterGroup title="Category">
        {categories.map((cat) => (
          <FilterCheckbox
            key={cat.id}
            label={cat.name}
            count={cat.count}
            checked={filters.categories.includes(cat.id)}
            onChange={() => toggleInArray("categories", cat.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Difficulty">
        {DIFFICULTIES.map((level) => (
          <FilterCheckbox
            key={level}
            label={level}
            checked={filters.difficulties.includes(level)}
            onChange={() => toggleInArray("difficulties", level)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {PRICES.map((p) => (
          <FilterCheckbox
            key={p.id}
            label={p.label}
            checked={filters.prices.includes(p.id)}
            onChange={() => toggleInArray("prices", p.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Duration">
        {DURATIONS.map((d) => (
          <FilterCheckbox
            key={d.id}
            label={d.label}
            checked={filters.durations.includes(d.id)}
            onChange={() => toggleInArray("durations", d.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Rating" last>
        {RATINGS.map((r) => (
          <FilterCheckbox
            key={r}
            label={
              <span>
                {r.toFixed(1)}+ <i className="bi bi-star-fill" style={{ color: "var(--lh-accent)", fontSize: "0.75em" }} />
              </span>
            }
            checked={filters.ratings.includes(r)}
            onChange={() => toggleInArray("ratings", r)}
          />
        ))}
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children, last }) {
  return (
    <div className={last ? "" : "mb-4 pb-3 border-bottom"}>
      <h4 style={{ fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.03em" }} className="text-uppercase mb-2">
        {title}
      </h4>
      <div className="d-flex flex-column gap-2">{children}</div>
    </div>
  );
}

function FilterCheckbox({ label, count, checked, onChange }) {
  return (
    <label className="d-flex align-items-center justify-content-between lh-cursor-pointer" style={{ fontSize: "0.88rem" }}>
      <span className="d-flex align-items-center gap-2">
        <input type="checkbox" checked={checked} onChange={onChange} className="form-check-input mt-0" style={{ cursor: "pointer" }} />
        {label}
      </span>
      {count !== undefined && <span style={{ color: "var(--lh-text-muted)", fontSize: "0.78rem" }}>{count}</span>}
    </label>
  );
}
