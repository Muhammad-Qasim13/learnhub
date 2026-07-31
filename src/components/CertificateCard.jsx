import { formatDate } from "../utils/formatters";

export default function CertificateCard({ course, certificate, onView }) {
  return (
    <div className="lh-card lh-card-hover p-4 h-100 d-flex flex-column">
      <div className="d-flex align-items-center gap-3 mb-3">
        <div className="lh-icon-circle" style={{ background: "var(--lh-gradient-accent)" }}>
          <i className="bi bi-patch-check-fill" />
        </div>
        <div>
          <h3 className="h6 mb-1">{course.title}</h3>
          <span style={{ fontSize: "0.78rem", color: "var(--lh-text-muted)" }}>Issued {formatDate(certificate.issuedAt)}</span>
        </div>
      </div>
      <p style={{ fontSize: "0.82rem" }} className="mb-3">Certificate ID: {certificate.certId}</p>
      <button type="button" className="btn-lh btn-lh-primary btn-lh-sm mt-auto" onClick={() => onView(course, certificate)}>
        <i className="bi bi-eye" /> View Certificate
      </button>
    </div>
  );
}
