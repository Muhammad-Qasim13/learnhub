import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Modal({ open, onClose, title, children, size = "md" }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="lh-modal-backdrop" onMouseDown={onClose}>
      <div
        className="lh-modal"
        style={{ maxWidth: size === "lg" ? 720 : size === "sm" ? 380 : 480 }}
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          {title && <h3 className="h5 mb-0">{title}</h3>}
          <button type="button" className="btn-lh-icon ms-auto" onClick={onClose} aria-label="Close">
            <i className="bi bi-x-lg" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}
