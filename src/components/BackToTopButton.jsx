import useScrollPosition from "../hooks/useScrollPosition";

export default function BackToTopButton() {
  const visible = useScrollPosition(500);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="lh-back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <i className="bi bi-arrow-up" />
    </button>
  );
}
