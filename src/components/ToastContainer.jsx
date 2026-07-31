import { useToast } from "../context/ToastContext";

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="lh-toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`lh-toast ${t.type}`} role="status">
          <i className={`bi ${t.icon}`} />
          <span className="flex-fill">{t.message}</span>
          <button
            type="button"
            className="btn-close btn-close-sm"
            style={{ fontSize: "0.65rem" }}
            onClick={() => removeToast(t.id)}
            aria-label="Dismiss"
          />
        </div>
      ))}
    </div>
  );
}
