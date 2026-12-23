import Link from 'next/link';
import { DocumentsSection } from '@/components/DocumentsSection';
import { NetworkEcosystemSection } from '@/components/ecosystem/NetworkEcosystemSection';
import { LeadershipSection } from '@/components/LeadershipSection';
import { MarqueeBand } from '@/components/MarqueeBand';
import {
  HERO_STATS,
  MARQUEE_PRIMARY,
  PILLAR_CARDS,
  SITE_CONFIG,
} from '@/data/site';

export default function HomePage() {
  return (
    <>
      <section
        className="panel panel-dark hero-panel"
        id="top"
        aria-labelledby="hero-heading"
      >
        <video
          className="hero-panel-video"
          id="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/images/quantum-ai-lab.jpg"
          aria-hidden="true"
        >
          <source src="/assets/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-panel-overlay" aria-hidden="true" />

        <div className="hero-center-content">
          <p className="hero-eyebrow hero-enter">
            {SITE_CONFIG.divisionName} • {SITE_CONFIG.tagline}
          </p>
          <h1 id="hero-heading" className="hero-enter hero-enter-delay-1">
            From Theory to{' '}
            <span className="accent-lavender bold-italic">Lab-to-Fab</span>
          </h1>
          <p className="hero-lead hero-enter hero-enter-delay-2">
            <strong>{SITE_CONFIG.companyName}</strong> (Core Division:{' '}
            <strong>{SITE_CONFIG.divisionName}</strong>) is India’s evidence-led
            deep-tech R&amp;D partner across Quantum Computing, AI, AI Chip
            Design, Post-Quantum Cryptography, Robotics &amp; Sustainable
            Engineering. <em>Evidence, Not Hype.</em>
          </p>
          <div className="hero-cta-row hero-enter hero-enter-delay-3">
            <Link href="/capabilities" className="btn btn-purple">
              <span>Explore 9 Capabilities</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <a
              href="/assets/docs/arqbit-company-profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark-outline"
            >
              <span>Company Profile (PDF)</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              href="/assets/docs/r2i-quantum-ai-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark-outline"
            >
              <span>R2I AICTE Brochure</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>

        <div className="hero-bottom-bar hero-enter hero-enter-delay-4">
          <div className="hero-stats" role="list" aria-label="Key milestones">
            {HERO_STATS.map((stat) => (
              <div className="hero-stat" role="listitem" key={stat.label}>
                <div
                  className="hero-stat-value"
                  data-count={stat.value}
                  data-suffix={stat.suffix}
                >
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MarqueeBand items={MARQUEE_PRIMARY} direction="left" />

      <section
        className="panel panel-white"
        id="explore"
        aria-labelledby="explore-heading"
      >
        <div className="section-top reveal">
          <div className="section-header-copy">
            <span className="section-pill">
              <span className="section-pill-num">01</span> — Explore ArQbit
            </span>
            <h2 id="explore-heading">
              Focused Pages for{' '}
              <span className="accent-purple">R&amp;D, Proof &amp; Programs</span>
            </h2>
            <p>
              Jump straight to the section you need without scrolling through a
              single long page.
            </p>
          </div>
        </div>

        <div className="grid-4 reveal-stagger">
          {PILLAR_CARDS.map((card) => (
            <Link href={card.href} className="pillar-card" key={card.href}>
              <div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
              <span className="pillar-link">
                {card.ctaLabel} <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <NetworkEcosystemSection />

      <section
        className="panel panel-white"
        id="about"
        aria-labelledby="about-heading"
      >
        <div className="section-top reveal">
          <div className="section-header-copy">
            <span className="section-pill">
              <span className="section-pill-num">02</span> — About ArQbit
            </span>
            <h2 id="about-heading">
              A Single Bridge from{' '}
              <span className="accent-purple">Research to Prototypes</span>
            </h2>
            <p>
              Why do so many strong ideas stop at the journal page or the
              classroom and never become a prototype a company can test? ArQbit
              is our answer.
            </p>
          </div>
        </div>

        <div className="visual-showcase reveal">
          <div className="visual-showcase-media">
            <img
              src="/assets/images/quantum-computer.jpg"
              alt="ArQbit Cryogenic Quantum Computer & Hardware Co-Design"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="visual-showcase-body">
            <span className="card-kicker">Core Division: ArQbit Quantum AI</span>
            <h3>Closing the Gap Between Theory and Working Systems</h3>
            <p>
              <strong>Vision:</strong> To become a trusted research-to-prototype
              partner across Quantum, AI, Silicon, and Sustainable Systems—while
              building India’s next generation of deep-tech talent from
              schoolchildren to doctoral fellows.
            </p>
            <p>
              <strong>Mission:</strong> Turn frontier science into measurable,
              reproducible prototypes through our <em>Evidence, Not Hype</em>{' '}
              standard, open-source tooling, and supervised industrial cohorts.
            </p>
            <div className="tag-row">
              <span className="tag-chip">Evidence, Not Hype</span>
              <span className="tag-chip">Tuned Baselines First</span>
              <span className="tag-chip">Lab-to-Fab Roadmap</span>
            </div>
          </div>
        </div>

        <div className="grid-2 reveal-stagger">
          <article className="evidence-card">
            <span className="card-kicker">The 4 Gaps We Close</span>
            <h3>Why Frontier Research Stalls Before Production</h3>
            <ul className="check-list">
              <li>
                <strong>Hype Over Evidence</strong> — Bold claims made without
                reproducible benchmarks, error bars, or resource estimates.
              </li>
              <li>
                <strong>No Tuned Classical Baselines</strong> — Quantum and
                hybrid ideas proposed without testing whether a well-tuned
                classical model solves the problem better and cheaper.
              </li>
              <li>
                <strong>AI Models Ignore Silicon</strong> — Algorithms trained
                on cloud GPUs fail when moved onto tight-memory edge hardware.
              </li>
              <li>
                <strong>Skills Stay Fragmented</strong> — Cryptography, AI,
                hardware, and physical systems taught in separate silos.
              </li>
            </ul>
          </article>

          <article className="evidence-card">
            <span className="card-kicker">6 Commitments on Every Project</span>
            <h3>What Partners Receive in Every Sprint</h3>
            <ul className="check-list">
              <li>
                <strong>Problem Before Technology</strong> — Start with the
                problem and pick the simplest tool that solves it reliably.
              </li>
              <li>
                <strong>Fair Comparison</strong> — Compare every new method
                against tuned classical baselines on the exact same dataset.
              </li>
              <li>
                <strong>Silicon-Aware AI</strong> — Design models with target
                memory, latency, and power budgets from Day 1.
              </li>
              <li>
                <strong>Safe Cryptography</strong> — Plan migration to NIST
                Post-Quantum standards with explicit key-size &amp; latency
                trade-offs.
              </li>
              <li>
                <strong>Human-in-the-Loop</strong> — Keep humans in clear
                control of high-stakes AI, robotic, and autonomous decisions.
              </li>
              <li>
                <strong>People Development</strong> — Train student interns and
                early-career researchers through verified, supervised cohorts.
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section
        className="panel panel-soft"
        id="research-record"
        aria-labelledby="record-heading"
      >
        <div className="section-top reveal">
          <div className="section-header-copy">
            <span className="section-pill">
              <span className="section-pill-num">03</span> — Research Record
            </span>
            <h2 id="record-heading">
              Grounded in{' '}
              <span className="accent-purple">Peer-Reviewed Science</span>
            </h2>
            <p>
              Anchored by doctoral researchers from NIT Arunachal Pradesh and
              Jadavpur University alongside industry-experienced engineers.
            </p>
          </div>
          <a
            href="/assets/docs/arqbit-company-profile.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark btn--compact"
          >
            <span>Company Profile</span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <dl className="kv-list reveal">
          <div className="kv-item">
            <dt className="kv-key">Company</dt>
            <dd className="kv-val">
              ArQbit Technologies Private Limited (Core Division: ArQbit Quantum
              AI)
            </dd>
          </div>
          <div className="kv-item">
            <dt className="kv-key">R&amp;D Contact Office</dt>
            <dd className="kv-val">{SITE_CONFIG.rdOffice}</dd>
          </div>
          <div className="kv-item">
            <dt className="kv-key">Research Record</dt>
            <dd className="kv-val">{SITE_CONFIG.researchRecord}</dd>
          </div>
        </dl>
      </section>

      <LeadershipSection />
      <DocumentsSection />
    </>
  );
}
