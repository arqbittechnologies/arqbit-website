import type { Metadata } from 'next';
import { MarqueeBand } from '@/components/MarqueeBand';
import { SubpageHero } from '@/components/SubpageHero';
import { MARQUEE_EVIDENCE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Evidence Model | ArQbit Technologies Pvt. Ltd.',
  description:
    "ArQbit's gated evidence ladder: from tuned baselines and ablation-led QML to silicon-aware prototypes.",
};

export default function EvidencePage() {
  return (
    <>
      <SubpageHero
        pill="Evidence Model"
        titlePrefix="Results in"
        titleAccent="Gates & Proof"
        lead="Pay for evidence, not promises. See how every R&D engagement progresses through gated milestones from baseline to silicon-aware prototype."
        actions={[
          { label: 'Explore 9 Capabilities', href: '/capabilities', variant: 'purple' },
          { label: 'Start a Conversation', href: '/contact', variant: 'dark-outline' },
        ]}
      />
<section className="panel panel-dark" id="evidence-ladder" aria-labelledby="evidence-heading">
            <div className="section-top reveal">
                <div className="section-header-copy">
                    <span className="section-pill"><span className="section-pill-num">04</span> — Evidence Model</span>
                    <h2 id="evidence-heading">Results in <span className="accent-lavender italic-emphasis">Gates &amp;
                            Proof</span></h2>
                    <p>Pay for evidence, not promises. Every engagement climbs five gated steps—partners decide to
                        continue only after reviewable proof.</p>
                </div>
                <a href="#contact" className="btn btn-purple btn--compact">
                    <span>Scope a Sprint</span>
                    <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
            </div>

            
            <div className="case-grid reveal">
                <article className="case-summary-card">
                    <div>
                        <span className="card-kicker">Quality Assurance</span>
                        <h3>Quantum-Honest Benchmarking</h3>
                        <p>Every quantum or hybrid result is reported beside a tuned classical baseline and a
                            quantum-inspired classical alternative, with full accounting of qubits, circuit depth,
                            shots,
                            noise, energy, and cost.</p>
                        <p>Use cases are scored 0–2 on five Quantum-Readiness criteria before any build begins.</p>
                    </div>

                    <div className="case-kpi-row">
                        <div>
                            <div className="case-kpi-val">G1–G4</div>
                            <div className="case-kpi-label">Decision Gates</div>
                        </div>
                        <div>
                            <div className="case-kpi-val case-kpi-val--purple">0–2 pts</div>
                            <div className="case-kpi-label">Readiness Score</div>
                        </div>
                        <div>
                            <div className="case-kpi-val">24 mo</div>
                            <div className="case-kpi-label">Lab-to-Fab Plan</div>
                        </div>
                    </div>

                    <a href="#gate-table" className="case-summary-footer">
                        <span>Inspect Gate Criteria</span>
                        <span className="btn-arrow btn-dark" aria-hidden="true">↗</span>
                    </a>
                </article>

                <article className="case-feature-card">
                    <div>
                        <h3>Algorithm-to-Silicon &amp; <span className="accent-lavender">Autonomous Systems</span></h3>
                        <p>We connect AI model teams with silicon architecture and field robotics—delivering quantised
                            edge inference profiles, ROS2 control loops with human oversight, and low-power monitoring
                            for real-world deployment.</p>
                    </div>
                    <div className="case-feature-strip" aria-hidden="true">
                        AI Chip Co-Design • ROS2 &amp; Drones • Edge AI • Green Compute • PQ-Secured Links
                    </div>
                    <div className="case-feature-mat reveal-media">
                        <img src="/assets/images/silicon-robotics.jpg"
                            alt="ArQbit Semiconductor Co-Design and Autonomous Robotics" loading="lazy"
                            decoding="async" />
                        <span className="case-mat-badge">Silicon to Field</span>
                    </div>
                </article>
            </div>

            <ol className="process-flow reveal-stagger" aria-label="Evidence ladder steps">
                <li className="process-step">
                    <span className="process-step-num">Step 01</span>
                    <span className="process-step-label">Challenge (G1)</span>
                </li>
                <li className="process-step">
                    <span className="process-step-num">Step 02</span>
                    <span className="process-step-label">Baseline (G2)</span>
                </li>
                <li className="process-step">
                    <span className="process-step-num">Step 03</span>
                    <span className="process-step-label">Sprint (G3)</span>
                </li>
                <li className="process-step">
                    <span className="process-step-num">Step 04</span>
                    <span className="process-step-label">Evidence (G4)</span>
                </li>
                <li className="process-step process-step--highlight">
                    <span className="process-step-num">Step 05</span>
                    <span className="process-step-label">Pilot / Spinout / Stop</span>
                </li>
            </ol>

            <div className="table-wrapper mb-md reveal" id="gate-table" tabIndex={0} role="region"
                aria-label="Evidence Ladder gate definitions">
                <table className="data-table">
                    <caption>Four Gated Milestones (G1–G4)</caption>
                    <thead>
                        <tr>
                            <th scope="col">Gate</th>
                            <th scope="col">Question It Answers</th>
                            <th scope="col">Evidence Required to Pass</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">G1</th>
                            <td data-label="Question It Answers">Well-posed? Is the problem specific, measurable, and
                                worth solving?</td>
                            <td data-label="Evidence Required to Pass">Signed challenge brief, success metrics, IP and
                                data-rights boundaries</td>
                        </tr>
                        <tr>
                            <th scope="row">G2</th>
                            <td data-label="Question It Answers">Baseline set? Do we know what we must beat?</td>
                            <td data-label="Evidence Required to Pass">Documented classical/incumbent baseline with
                                reproducible code and data split</td>
                        </tr>
                        <tr>
                            <th scope="row">G3</th>
                            <td data-label="Question It Answers">Prototype real? Does a working prototype exist and run
                                end to end?</td>
                            <td data-label="Evidence Required to Pass">Milestone logs, curated dataset pipeline, running
                                demo</td>
                        </tr>
                        <tr>
                            <th scope="row">G4</th>
                            <td data-label="Question It Answers">Worth scaling? Did it beat the baseline at acceptable
                                cost and risk?</td>
                            <td data-label="Evidence Required to Pass">Benchmark package, failure cases, resource &amp;
                                security review, go/no-go memo</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="card card--dark mb-md reveal">
                <span className="card-kicker">24-Month Roadmap</span>
                <h3>Partnerships &amp; Lab-to-Fab Scale</h3>
                <ul className="clean-list">
                    <li><strong>0–6 Months (Foundation):</strong> Define priority problems, launch tracks, set up gates
                    </li>
                    <li><strong>6–12 Months (Demonstration):</strong> Build silicon-aware prototypes with initial
                        baselines</li>
                    <li><strong>12–18 Months (Field Pilots):</strong> Co-development pilots and outcome validation</li>
                    <li><strong>18–24 Months (Scale &amp; Fab):</strong> Lab-to-fab guidance and customer validation
                    </li>
                </ul>
            </div>

            <div className="subsection reveal">
                <h3 className="subsection-title">Quantum-Readiness Scorecard &amp; Talent-to-Prototype Flywheel</h3>
                <p className="subsection-lead">Before any build, a use case is scored 0–2 on five criteria. Staffed through
                    our <strong>Learn → Research → Build → Validate</strong> flywheel, each sprint produces trained
                    engineers and reusable benchmark assets.</p>
                <div className="table-wrapper" tabIndex={0} role="region" aria-label="Quantum-Readiness Scorecard criteria">
                    <table className="data-table">
                        <caption>Quantum-Readiness Scorecard (0–2 per Criterion)</caption>
                        <thead>
                            <tr>
                                <th scope="col">Criterion</th>
                                <th scope="col">Strong Fit (Score 2)</th>
                                <th scope="col">Weak Fit (Score 0)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">Problem Structure</th>
                                <td data-label="Strong Fit (Score 2)">Combinatorial, simulation or kernel structure that
                                    maps to circuits</td>
                                <td data-label="Weak Fit (Score 0)">Plain tabular prediction with strong classical
                                    models</td>
                            </tr>
                            <tr>
                                <th scope="row">Data Encoding Cost</th>
                                <td data-label="Strong Fit (Score 2)">Small, rich feature sets that encode cheaply</td>
                                <td data-label="Weak Fit (Score 0)">Large raw data needing expensive state preparation
                                </td>
                            </tr>
                            <tr>
                                <th scope="row">Noise Tolerance</th>
                                <td data-label="Strong Fit (Score 2)">Shallow circuits that survive current noise</td>
                                <td data-label="Weak Fit (Score 0)">Deep circuits that need error correction</td>
                            </tr>
                            <tr>
                                <th scope="row">Baseline Strength</th>
                                <td data-label="Strong Fit (Score 2)">Classical methods plateau or are costly</td>
                                <td data-label="Weak Fit (Score 0)">Classical methods already meet the target</td>
                            </tr>
                            <tr>
                                <th scope="row">Business Value</th>
                                <td data-label="Strong Fit (Score 2)">Clear payoff if accuracy or cost improves</td>
                                <td data-label="Weak Fit (Score 0)">Marginal payoff either way</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="subsection reveal">
                <h3 className="subsection-title">Four Partnership Pathways &amp; Eight Priority Sectors</h3>
                <div className="grid-4 mt-md reveal-stagger">
                    <div className="card card--dark">
                        <span className="card-kicker">Pathway A</span>
                        <h4>Sponsored R&amp;D Sprints</h4>
                        <p>Co-define a challenge, set baselines, and run a supervised sprint ending in a prototype and
                            report.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Pathway B</span>
                        <h4>Co-Creation Labs</h4>
                        <p>Linked academic &amp; workforce labs, specialised quantum/AI/chip tracks, and doctoral/intern
                            cohorts.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Pathway C</span>
                        <h4>Field Pilots &amp; Lab-to-Fab</h4>
                        <p>Move validated prototypes into live trials or pilot lines with full IP and data-rights
                            clarity.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Pathway D</span>
                        <h4>IP Licensing &amp; Spin-Outs</h4>
                        <p>License validated workflows and architectures, and co-create spin-outs with rigorous
                            diligence.</p>
                    </div>
                </div>

                <div className="grid-4 mt-md reveal-stagger">
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 01</span>
                        <h4>Infrastructure &amp; Smart Systems</h4>
                        <p>Structural monitoring, digital twins, automated inspection.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 02</span>
                        <h4>Healthcare &amp; Biomedical</h4>
                        <p>Trustworthy AI diagnostics, secure multimodal data workflows.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 03</span>
                        <h4>Supply Chains &amp; Logistics</h4>
                        <p>Blockchain traceability, route optimisation, predictive inventory.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 04</span>
                        <h4>Defense &amp; Critical Comms</h4>
                        <p>Post-quantum security, autonomous robotics, tamper-evident links.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 05</span>
                        <h4>Precision Agriculture</h4>
                        <p>Drone imagery, multispectral sensing, crop analytics.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 06</span>
                        <h4>Fintech &amp; Secure Transactions</h4>
                        <p>Fraud detection, blockchain auditability, post-quantum resilience.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 07</span>
                        <h4>Renewable Energy</h4>
                        <p>Grid optimisation, low-power edge monitoring for solar &amp; wind.</p>
                    </div>
                    <div className="card card--dark">
                        <span className="card-kicker">Sector 08</span>
                        <h4>Industrial Manufacturing</h4>
                        <p>Vision-based quality inspection, predictive maintenance.</p>
                    </div>
                </div>
            </div>
        </section>
      <MarqueeBand items={MARQUEE_EVIDENCE} direction="right" dark />
    </>
  );
}