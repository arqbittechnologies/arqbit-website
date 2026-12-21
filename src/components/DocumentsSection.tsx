export function DocumentsSection() {
  return (
    <section
      className="panel panel-dark"
      id="documents"
      aria-labelledby="documents-heading"
    >
      <div className="section-top reveal">
        <div className="section-header-copy">
          <span className="section-pill">
            <span className="section-pill-num">08</span> — Official Documents
          </span>
          <h2 id="documents-heading">
            Company Profile &amp; <span className="accent-lavender">Brochures</span>
          </h2>
          <p>
            Download or view our complete 2026 Company Profile and the
            AICTE-aligned R2I Quantum &amp; AI Internship Brochure.
          </p>
        </div>
      </div>

      <div className="grid-2 reveal-stagger">
        <article className="doc-card doc-card--white">
          <div>
            <span className="card-kicker">PDF Document • 2026 Edition</span>
            <h3>ArQbit Company Profile 2026</h3>
            <p>
              Deep-Tech R&amp;D Partner overview: 9 core focus areas, Evidence
              Ladder (G1–G4), Quantum-Honest Benchmarking, 8 priority industry
              sectors, 24-month roadmap &amp; leadership.
            </p>
          </div>
          <div className="doc-actions">
            <a
              href="/assets/docs/arqbit-company-profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark"
            >
              <span>View PDF</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              href="/assets/docs/arqbit-company-profile.pdf"
              download
              className="btn btn-light-outline"
            >
              <span>Download</span>
              <span className="btn-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </article>

        <article className="doc-card">
          <div>
            <span className="card-kicker">PDF Document • AICTE Aligned</span>
            <h3>R2I Quantum &amp; AI AICTE Brochure</h3>
            <p>
              Complete Research-to-Industry (R2I) industrial training &amp;
              internship guide: 1 &amp; 6 month tracks, 6 course offers, 3
              capstone pathways, NBA outcomes &amp; AICTE Formats 1–10.
            </p>
          </div>
          <div className="doc-actions">
            <a
              href="/assets/docs/r2i-quantum-ai-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-purple"
            >
              <span>View PDF</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              href="/assets/docs/r2i-quantum-ai-brochure.pdf"
              download
              className="btn btn-dark-outline"
            >
              <span>Download</span>
              <span className="btn-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
