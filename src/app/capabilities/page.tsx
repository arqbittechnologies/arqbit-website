import type { Metadata } from 'next';
import { CapabilityTabs } from '@/components/CapabilityTabs';
import { SubpageHero } from '@/components/SubpageHero';

export const metadata: Metadata = {
  title: 'Capabilities | ArQbit Technologies Pvt. Ltd.',
  description:
    "Explore ArQbit's nine core deep-tech R&D focus areas across Quantum Computing, AI, AI Chip Design, PQC, Robotics & Sustainable Engineering.",
};

export default function CapabilitiesPage() {
  return (
    <>
<svg className="visually-hidden" width="0" height="0" aria-hidden="true" >
        <defs>
            <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7854D8" />
                <stop offset="100%" stopColor="#B9A0F5" />
            </linearGradient>
            <linearGradient id="softMatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EDE7FC" />
                <stop offset="100%" stopColor="#F7F7F8" />
            </linearGradient>
        </defs>
    </svg>
      <SubpageHero
        pill="Capabilities"
        titlePrefix="Nine Core"
        titleAccent="Focus Areas"
        lead="Explore our deep-tech R&D capabilities across Quantum Computing, AI, AI Chip Co-Design, Post-Quantum Cryptography, Robotics, and Sustainable Engineering."
        actions={[
          { label: 'View Evidence Model', href: '/evidence', variant: 'purple' },
          { label: 'Scope an R&D Sprint', href: '/contact', variant: 'dark-outline' },
        ]}
      />
<section className="panel panel-white" id="core-areas" aria-labelledby="capabilities-heading">
            <div className="section-top reveal">
                <div className="section-header-copy">
                    <span className="section-pill"><span className="section-pill-num">03</span> — Capabilities</span>
                    <h2 id="capabilities-heading">Nine Core <span className="accent-purple">Focus Areas</span></h2>
                    <p>Every engagement draws on one or more of nine focus areas—reported with a tuned baseline,
                        documented failure cases, and explicit resource cost.</p>
                </div>
                <a href="#capability-deep-dive" className="btn btn-dark btn--compact">
                    <span>Deep-Dive Specs</span>
                    <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
            </div>

            <div className="cap-grid reveal-stagger">
                
                <article className="cap-card cap-card--wide">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">01 • Talent Pathway</span>
                        <span>Portfolio-as-Credential</span>
                    </div>
                    <div className="cap-card-body">
                        <h4>EdTech &amp; Talent Development</h4>
                        <p>Learner-to-R&amp;D engineer pathway (Foundation → Practitioner → R&amp;D Intern → R&amp;D
                            Engineer), campus co-creation labs, and LKG–Class 12 school tracks.</p>
                    </div>
                    <span className="cap-card-tag">Verified Code Repos</span>
                    <img src="/assets/images/capability-wave-purple.jpg" alt="" className="cap-card-wave" loading="lazy"
                        decoding="async" aria-hidden="true" />
                </article>

                <article className="cap-card cap-card--medium">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">02 • Quantum</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <ellipse cx="100" cy="100" fill="none" rx="75" ry="30" stroke="url(#purpleGrad)"
                                    strokeWidth="7" transform="rotate(30, 100, 100)" />
                                <ellipse cx="100" cy="100" fill="none" rx="75" ry="30" stroke="#7854D8"
                                    strokeDasharray="10 6" strokeWidth="5" transform="rotate(-30, 100, 100)" />
                                <circle cx="100" cy="100" fill="#151519" r="14" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>Quantum Computing</h4>
                        <p>Noise-aware circuit prototyping in Qiskit and PennyLane, variational algorithms, readiness
                            assessments, and quantum-inspired classical baselines.</p>
                    </div>
                    <div className="cap-card-strip" aria-hidden="true">
                        Qiskit • PennyLane • Variational Circuits • Resource &amp; Noise Card
                    </div>
                </article>

                
                <article className="cap-card">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">03</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <ellipse cx="100" cy="100" fill="none" rx="75" ry="30" stroke="url(#purpleGrad)"
                                    strokeWidth="7" transform="rotate(45, 100, 100)" />
                                <ellipse cx="100" cy="100" fill="none" rx="75" ry="30" stroke="#A78BFA"
                                    strokeDasharray="10 6" strokeWidth="5" transform="rotate(-45, 100, 100)" />
                                <circle cx="100" cy="100" fill="#151519" r="13" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>Quantum Machine Learning</h4>
                        <p>Hybrid quantum-classical neural networks, QGANs for imbalanced data, multimodal medical
                            imaging fusion, and strict ablation studies.</p>
                    </div>
                    <span className="cap-card-tag">Ablation-First Hybrid Design</span>
                </article>

                <article className="cap-card">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">04</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <circle cx="100" cy="100" fill="url(#purpleGrad)" r="15" />
                                <circle cx="58" cy="68" fill="#7854D8" r="9" />
                                <circle cx="142" cy="68" fill="#B9A0F5" r="9" />
                                <circle cx="58" cy="132" fill="#B9A0F5" r="9" />
                                <circle cx="142" cy="132" fill="#7854D8" r="9" />
                                <line x1="100" y1="100" x2="58" y2="68" stroke="#7854D8" strokeWidth="5" />
                                <line x1="100" y1="100" x2="142" y2="68" stroke="#A78BFA" strokeWidth="5" />
                                <line x1="100" y1="100" x2="58" y2="132" stroke="#A78BFA" strokeWidth="5" />
                                <line x1="100" y1="100" x2="142" y2="132" stroke="#7854D8" strokeWidth="5" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>Classical Machine Learning</h4>
                        <p>Computer vision, industrial inspection, tabular/sensor modelling, subgroup explainability,
                            and
                            post-deployment drift monitoring.</p>
                    </div>
                    <span className="cap-card-tag">Tuned-Baseline First</span>
                </article>

                <article className="cap-card">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">05</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <rect x="45" y="45" width="110" height="110" rx="16" fill="url(#softMatGrad)"
                                    stroke="#7854D8" strokeWidth="6" />
                                <circle cx="80" cy="94" r="10" fill="#7854D8" />
                                <circle cx="120" cy="94" r="10" fill="#151519" />
                                <path d="M74 126 Q100 142 126 126" fill="none" stroke="#7854D8" strokeWidth="6"
                                    strokeLinecap="round" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>Agentic AI</h4>
                        <p>Task-specific LLM &amp; RAG pipelines, multi-step tool-calling agents, industrial digital
                            twins, and logged human-override controls.</p>
                    </div>
                    <span className="cap-card-tag">Human-in-the-Loop by Default</span>
                </article>

                
                <article className="cap-card cap-card--half">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">06 • Silicon</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <rect fill="url(#softMatGrad)" height="110" rx="12" width="110" x="45" y="45"
                                    stroke="#7854D8" strokeWidth="5" />
                                <rect fill="url(#purpleGrad)" height="54" rx="8" width="54" x="73" y="73" />
                                <circle cx="100" cy="100" fill="#FFFFFF" r="9" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>AI Chip Design</h4>
                        <p>Algorithm-to-silicon co-design, QML &amp; ML workload profiling, quantisation, pruning, and
                            edge inference mapping with silicon partners.</p>
                    </div>
                    <span className="cap-card-tag">Hardware-Aware Model Sheet</span>
                </article>

                <article className="cap-card cap-card--half">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">07 • Security</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <rect x="55" y="90" width="90" height="70" rx="10" fill="url(#purpleGrad)" />
                                <path d="M72 90 V68 a28 28 0 0 1 56 0 V90" fill="none" stroke="#151519"
                                    strokeWidth="10" />
                                <circle cx="100" cy="125" r="9" fill="#FFFFFF" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>Post-Quantum Cryptography</h4>
                        <p>Standards-first migration to NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205
                            (SLH-DSA),
                            cryptographic inventory &amp; edge benchmarking.</p>
                    </div>
                    <span className="cap-card-tag">Edge-Budgeted PQC</span>
                </article>

                
                <article className="cap-card cap-card--half">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">08 • Autonomy</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <line x1="55" y1="55" x2="145" y2="145" stroke="url(#purpleGrad)" strokeWidth="8"
                                    strokeLinecap="round" />
                                <line x1="145" y1="55" x2="55" y2="145" stroke="url(#purpleGrad)" strokeWidth="8"
                                    strokeLinecap="round" />
                                <circle cx="55" cy="55" r="16" fill="none" stroke="#7854D8" strokeWidth="5" />
                                <circle cx="145" cy="55" r="16" fill="none" stroke="#7854D8" strokeWidth="5" />
                                <circle cx="55" cy="145" r="16" fill="none" stroke="#7854D8" strokeWidth="5" />
                                <circle cx="145" cy="145" r="16" fill="none" stroke="#7854D8" strokeWidth="5" />
                                <rect x="80" y="80" width="40" height="40" rx="8" fill="#151519" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>Robotics &amp; Drones</h4>
                        <p>Autonomous aerial &amp; ground robotics, ROS2, Sense-Decide-Act-Fallback control loops,
                            multispectral inspection, and PQ-secured field links.</p>
                    </div>
                    <span className="cap-card-tag">Field Safety by Design</span>
                </article>

                <article className="cap-card cap-card--half">
                    <div className="cap-card-meta">
                        <span className="cap-card-num">09 • Sustainability</span>
                        <div className="cap-card-icon">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <path d="M100,148 C58,148 58,82 100,58 C142,82 142,148 100,148 Z"
                                    fill="url(#softMatGrad)" stroke="#7854D8" strokeWidth="6" />
                                <line x1="100" y1="148" x2="100" y2="62" stroke="#151519" strokeWidth="6" />
                            </svg>
                        </div>
                    </div>
                    <div className="cap-card-body">
                        <h4>Sustainable Engineering</h4>
                        <p>Renewable energy &amp; grid optimisation, low-power edge monitoring for solar/wind assets,
                            precision agriculture, and structural digital twins.</p>
                    </div>
                    <span className="cap-card-tag">Green Compute Budgeting</span>
                </article>
            </div>

            
            <CapabilityTabs />`r`n      </section>
    </>
  );
}