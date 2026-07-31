export default function SearchBar({ value, onChange, placeholder = "Search courses...", size = "md" }) {
  return (
    <div className="position-relative">
      <i
        className="bi bi-search position-absolute"
        style={{ left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--lh-text-muted)" }}
      />
      <input
        type="search"
        className="lh-form-control"
        style={{ paddingLeft: 42, height: size === "lg" ? 52 : 44, borderRadius: "var(--lh-radius-pill)" }}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search courses"
      />
    </div>
  );
}
