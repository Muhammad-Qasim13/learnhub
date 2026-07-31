export default function StarRating({ rating = 0, size = "0.9rem", showValue = true, reviews }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;

  return (
    <span className="d-inline-flex align-items-center gap-1" style={{ fontSize: size }}>
      <span className="lh-stars">
        {Array.from({ length: 5 }).map((_, i) => {
          let icon = "bi-star";
          if (i < full) icon = "bi-star-fill";
          else if (i === full && half) icon = "bi-star-half";
          return <i key={i} className={`bi ${icon}`} />;
        })}
      </span>
      {showValue && <span className="fw-semibold" style={{ color: "var(--lh-text-dark)" }}>{rating.toFixed(1)}</span>}
      {reviews !== undefined && (
        <span style={{ color: "var(--lh-text-muted)", fontSize: "0.85em" }}>({reviews.toLocaleString()})</span>
      )}
    </span>
  );
}
