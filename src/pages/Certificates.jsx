import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { getCourseById, getInstructorById } from "../data/courses";
import { formatDate } from "../utils/formatters";
import CertificateCard from "../components/CertificateCard";
import Modal from "../components/Modal";

function buildCertificateHtml({ studentName, courseTitle, instructorName, issuedAt, certId }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Certificate — ${courseTitle}</title>
<style>
  @page { size: landscape; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 48px; font-family: 'Segoe UI', Arial, sans-serif;
    background: #f8fafc; display: flex; align-items: center; justify-content: center; min-height: 100vh;
  }
  .cert {
    width: 100%; max-width: 980px; background: #fff; border: 10px solid #2563EB;
    border-image: linear-gradient(135deg, #2563EB, #7C3AED) 1;
    padding: 70px 60px; text-align: center; position: relative; border-radius: 8px;
    box-shadow: 0 20px 60px rgba(15,23,42,0.15);
  }
  .seal {
    width: 96px; height: 96px; border-radius: 50%;
    background: linear-gradient(135deg, #F59E0B, #fb923c);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 42px; margin: 0 auto 24px; box-shadow: 0 10px 24px rgba(245,158,11,0.4);
  }
  .eyebrow { text-transform: uppercase; letter-spacing: 3px; color: #7C3AED; font-weight: 700; font-size: 13px; margin-bottom: 18px; }
  h1 { font-size: 20px; color: #64748B; font-weight: 500; margin: 0 0 6px; }
  h2 { font-size: 40px; color: #0F172A; margin: 0 0 22px; font-weight: 800; }
  .course { font-size: 26px; color: #2563EB; font-weight: 700; margin-bottom: 28px; }
  .meta { display: flex; justify-content: center; gap: 60px; margin-top: 40px; font-size: 13px; color: #64748B; }
  .meta strong { display: block; color: #0F172A; font-size: 15px; margin-top: 4px; }
  .footer-line { margin-top: 44px; font-size: 11px; color: #94A3B8; letter-spacing: 1px; }
  @media print { body { background: #fff; padding: 0; } .cert { box-shadow: none; } }
</style>
</head>
<body>
  <div class="cert">
    <div class="seal">&#127942;</div>
    <div class="eyebrow">Certificate of Completion</div>
    <h1>This certifies that</h1>
    <h2>${studentName}</h2>
    <h1>has successfully completed the course</h1>
    <div class="course">${courseTitle}</div>
    <div class="meta">
      <div>Instructor<strong>${instructorName}</strong></div>
      <div>Date Issued<strong>${formatDate(issuedAt)}</strong></div>
      <div>Certificate ID<strong>${certId}</strong></div>
    </div>
    <div class="footer-line">LEARNHUB &middot; VERIFIED DIGITAL CERTIFICATE</div>
  </div>
  <script>window.onload = () => window.print();<\/script>
</body>
</html>`;
}

export default function Certificates() {
  const { certificates } = useData();
  const { user } = useAuth();
  const [active, setActive] = useState(null);

  const handleDownload = (course, certificate) => {
    const instructor = getInstructorById(course.instructorId);
    const html = buildCertificateHtml({
      studentName: user.name,
      courseTitle: course.title,
      instructorName: instructor ? instructor.name : "LearnHub Faculty",
      issuedAt: certificate.issuedAt,
      certId: certificate.certId,
    });
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  return (
    <div className="container-xl py-4 py-md-5">
      <div className="mb-4">
        <h1 className="section-title mb-2">Certificates</h1>
        <p className="section-subtitle">Certificates are generated automatically once you reach 100% progress in a course.</p>
      </div>

      {certificates.length === 0 ? (
        <div className="lh-card p-5 text-center">
          <i className="bi bi-patch-check" style={{ fontSize: "2.6rem", color: "var(--lh-text-muted)" }} />
          <h3 className="h5 mt-3">No certificates yet</h3>
          <p style={{ color: "var(--lh-text-light)" }}>Finish a course to earn your first certificate.</p>
          <NavLink to="/my-learning" className="btn-lh btn-lh-primary">Go to My Learning</NavLink>
        </div>
      ) : (
        <div className="row g-4">
          {certificates.map((cert) => {
            const course = getCourseById(cert.courseId);
            if (!course) return null;
            return (
              <div className="col-md-6 col-lg-4" key={cert.certId}>
                <CertificateCard course={course} certificate={cert} onView={(c, cf) => setActive({ course: c, certificate: cf })} />
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!active} onClose={() => setActive(null)} title="Certificate Preview" size="lg">
        {active && (
          <div>
            <div className="lh-certificate">
              <div className="lh-certificate-seal"><i className="bi bi-trophy-fill" /></div>
              <div className="eyebrow" style={{ color: "var(--lh-secondary)", letterSpacing: "2px", fontWeight: 700, fontSize: "0.78rem", textTransform: "uppercase", marginBottom: 12 }}>
                Certificate of Completion
              </div>
              <p style={{ color: "#64748B", marginBottom: 4 }}>This certifies that</p>
              <h2 className="h3 mb-2">{user.name}</h2>
              <p style={{ color: "#64748B", marginBottom: 4 }}>has successfully completed</p>
              <h3 className="h5 mb-4" style={{ color: "var(--lh-primary)" }}>{active.course.title}</h3>
              <div className="d-flex justify-content-center gap-4 flex-wrap" style={{ fontSize: "0.8rem", color: "#64748B" }}>
                <span>Issued {formatDate(active.certificate.issuedAt)}</span>
                <span>ID: {active.certificate.certId}</span>
              </div>
            </div>
            <button
              type="button"
              className="btn-lh btn-lh-primary btn-lh-block mt-4"
              onClick={() => handleDownload(active.course, active.certificate)}
            >
              <i className="bi bi-download" /> Download / Print Certificate
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
