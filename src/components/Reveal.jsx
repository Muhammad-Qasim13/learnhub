import useReveal from "../hooks/useReveal";

/** Wraps children and fades/slides them in once scrolled into view. */
export default function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  const delayClass = delay > 0 ? `lh-reveal-delay-${Math.min(delay, 4)}` : "";

  return (
    <div ref={ref} className={`lh-reveal ${visible ? "lh-reveal-visible" : ""} ${delayClass} ${className}`}>
      {children}
    </div>
  );
}
