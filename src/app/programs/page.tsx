import type { Metadata } from 'next';
import { DocumentsSection } from '@/components/DocumentsSection';
import { SubpageHero } from '@/components/SubpageHero';

export const metadata: Metadata = {
  title: 'Programs & Brochures | ArQbit Technologies Pvt. Ltd.',
  description:
    'R2I AICTE Industrial Training & Internship, ArQbit Quantum AI School (LKG-12), and official brochures.',
};

export default function ProgramsPage() {
  return (
    <>
      <SubpageHero
        pill="Programs & Training"
        titlePrefix="R2I Internship &"
        titleAccent="Quantum AI School"
        lead="AICTE-aligned industrial training and research internships for engineering & science students, alongside structured AI education from LKG to Class 12."
        actions={[
          { label: 'R2I AICTE Internship', href: '#r2i-internship', variant: 'purple' },
          { label: 'Quantum AI School', href: '#school', variant: 'dark-outline' },
        ]}
      />
<section className="panel panel-white" id="r2i-internship" aria-labelledby="r2i-heading">
            <div className="section-top reveal">
                <div className="section-header-copy">
                    <span className="section-pill"><span className="section-pill-num">05</span> — R2I Internship</span>
                    <h2 id="r2i-heading">Quantum &amp; AI Research, <span className="accent-purple">Industrial Training
                            &amp; Internship</span></h2>
                    <p>Aligned with AICTE Model Internship Guidelines for B.Tech, BCA, MCA, M.Tech, B.Sc., and M.Sc.
                        students—combining 7 curriculum modules, 24 advanced subjects, and 10 official AICTE formats.
                    </p>
                </div>
                <a href="/assets/docs/r2i-quantum-ai-brochure.pdf" target="_blank" rel="noopener noreferrer"
                    className="btn btn-dark btn--compact">
                    <span>R2I Brochure</span>
                    <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
            </div>

            <div className="grid-2 reveal-stagger">
                <article className="r2i-track-card">
                    <span className="card-kicker">Track 1</span>
                    <h3>Research Essentials</h3>
                    <div className="r2i-price">INR 4,999</div>
                    <ul className="clean-list">
                        <li><strong>Duration:</strong> 1 Month (4 Weeks)</li>
                        <li><strong>Guided Hours:</strong> 16 guided lab hours + project mentoring</li>
                        <li><strong>Focus:</strong> Qubits, superposition, Qiskit circuits, introductory hybrid QML
                            &amp; classical baseline</li>
                        <li><strong>Research Outcome:</strong> One original research manuscript (target)</li>
                        <li><strong>Academic Credits:</strong> Subject to institute approval</li>
                    </ul>
                </article>

                <article className="r2i-track-card r2i-track-card--featured">
                    <span className="card-kicker">Track 2 • Saves INR 4,995</span>
                    <h3>Extended Research &amp; Capstone</h3>
                    <div className="r2i-price">INR 24,999</div>
                    <ul className="clean-list">
                        <li><strong>Duration:</strong> 6 Months (20–24 Weeks)</li>
                        <li><strong>Guided Hours:</strong> 90 guided lab hours • 400–600 total workload hours</li>
                        <li><strong>Focus:</strong> VQE/QAOA, QNNs &amp; kernels (Qiskit/PennyLane), noise-aware
                            benchmarking &amp; extended capstone</li>
                        <li><strong>Research Outcome:</strong> One original research manuscript (target)</li>
                        <li><strong>Academic Credits:</strong> Subject to institute approval</li>
                    </ul>
                </article>
            </div>

            <div className="subsection reveal">
                <h3 className="subsection-title">Six Course Offers (24 Advanced Subjects)</h3>
                <div className="grid-3 mt-md reveal-stagger">
                    <div className="card">
                        <span className="card-kicker">Course 1</span>
                        <h4>Quantum &amp; Secure Computing</h4>
                        <p>Quantum Computing (Qiskit, Grover, QFT), QML (VQC, QNN), Post-Quantum Cryptography (lattice
                            &amp; hash-based), Cybersecurity (OWASP).</p>
                    </div>
                    <div className="card">
                        <span className="card-kicker">Course 2</span>
                        <h4>Intelligent Hardware &amp; Robotics</h4>
                        <p>AI Chip Design (accelerators, GPUs, NPUs, RTL), Robotics &amp; Automation (ROS, PLCs), Drone
                            Technology, Edge AI quantisation.</p>
                    </div>
                    <div className="card">
                        <span className="card-kicker">Course 3</span>
                        <h4>Language &amp; Generative AI</h4>
                        <p>NLP embeddings, LLMs (transformers, fine-tuning), RAG (vector search, grounded answers),
                            Generative AI (text, image, code).</p>
                    </div>
                    <div className="card">
                        <span className="card-kicker">Course 4</span>
                        <h4>Agentic, Vision &amp; Multimodal AI</h4>
                        <p>Agentic AI (tool use, planning, multi-agent flows), Computer Vision (CNNs, detection),
                            Multimodal AI, MLOps &amp; drift.</p>
                    </div>
                    <div className="card">
                        <span className="card-kicker">Course 5</span>
                        <h4>Cloud, DevOps &amp; Networks</h4>
                        <p>Cloud Computing (VMs, containers, serverless), DevOps (Git, CI/CD, IaC), Sustainable AI,
                            Network Engineering (SDN, 5G).</p>
                    </div>
                    <div className="card">
                        <span className="card-kicker">Course 6</span>
                        <h4>Software &amp; Data Engineering</h4>
                        <p>Software Engineering (SDLC, Agile, UML), DBMS (SQL, NoSQL), UI/UX Design (wireframes,
                            prototypes), Software Testing &amp; QA.</p>
                    </div>
                </div>
            </div>

            <div className="split-layout mt-md reveal">
                <div className="card">
                    <span className="card-kicker">3 Capstone Pathways</span>
                    <h3>End-to-End Final Project</h3>
                    <ul className="clean-list">
                        <li><strong>01 Quantum &amp; Secure Computing:</strong> Benchmark study comparing QML or PQC
                            against classical baselines.</li>
                        <li><strong>02 Generative &amp; Agentic AI App:</strong> LLM/RAG/multi-agent app with tested UI,
                            safety evaluation &amp; MLOps.</li>
                        <li><strong>03 Edge, Robotics &amp; Cloud:</strong> Vision/Edge AI deployed on
                            robot/drone/edge board with CI/CD &amp; energy metrics.</li>
                    </ul>
                </div>

                <div className="card">
                    <span className="card-kicker">The ArQbit Toolchain</span>
                    <h3>Hands-On Engineering Stack</h3>
                    <ul className="clean-list">
                        <li><strong>Python &amp; PyTorch:</strong> Core language, deep learning &amp; data work</li>
                        <li><strong>Qiskit &amp; PennyLane:</strong> Quantum circuits &amp; QML simulators</li>
                        <li><strong>LLM &amp; RAG Stack:</strong> Transformers, embeddings &amp; vector search</li>
                        <li><strong>Docker, Cloud &amp; CI/CD:</strong> Containers, MLOps &amp; cloud sandboxes</li>
                        <li><strong>ROS &amp; Edge Boards:</strong> Robots, drones &amp; on-device inference</li>
                        <li><strong>Git &amp; Test Tools:</strong> Version control, automated testing &amp; QA</li>
                    </ul>
                </div>
            </div>

            <div className="subsection reveal">
                <h3 className="subsection-title">The Mathematics You Will Use &amp; Internship Journey</h3>
                <p className="subsection-lead">Linear algebra, probability, and optimisation connect quantum circuits,
                    neural networks, LLMs, and autonomous agents.</p>
                <div className="math-grid">
                    <div className="math-card">
                        <span className="math-card-title">Qubit State</span>
                        <code className="math-formula">|ψ⟩ = α|0⟩ + β|1⟩,  |α|² + |β|² = 1</code>
                        <p>Unit vector in 2D complex space; measurement probabilities come from amplitudes.</p>
                    </div>
                    <div className="math-card">
                        <span className="math-card-title">Self-Attention (LLMs)</span>
                        <code className="math-formula">softmax(QKᵀ / √dₖ) V</code>
                        <p>Each token weighs every other token by similarity inside large language models.</p>
                    </div>
                    <div className="math-card">
                        <span className="math-card-title">Retrieval for RAG</span>
                        <code className="math-formula">sim(q, d) = (q · d) / (‖q‖ ‖d‖)</code>
                        <p>Cosine similarity between query and document embeddings selects grounded passages.</p>
                    </div>
                </div>

                <ol className="process-flow reveal-stagger" aria-label="Internship journey steps">
                    <li className="process-step">
                        <span className="process-step-num">01</span>
                        <span className="process-step-label">Apply (Format 1 to TPO)</span>
                    </li>
                    <li className="process-step">
                        <span className="process-step-num">02</span>
                        <span className="process-step-label">Plan (Synopsis &amp; Learning Plan)</span>
                    </li>
                    <li className="process-step">
                        <span className="process-step-num">03</span>
                        <span className="process-step-label">Train (Hands-On Labs &amp; Daily Logs)</span>
                    </li>
                    <li className="process-step">
                        <span className="process-step-num">04</span>
                        <span className="process-step-label">Capstone (One Core Problem)</span>
                    </li>
                    <li className="process-step process-step--highlight">
                        <span className="process-step-num">05</span>
                        <span className="process-step-label">Evaluate (Report &amp; Viva-Voce)</span>
                    </li>
                </ol>
            </div>

            <div className="subsection reveal">
                <h3 className="subsection-title">Outcomes Mapped to NBA Attributes &amp; 10 Official AICTE Formats</h3>
                <div className="table-wrapper mb-md" tabIndex={0} role="region"
                    aria-label="NBA Graduate Attributes mapped to ArQbit internship activities">
                    <table className="data-table">
                        <caption>NBA Graduate Attributes (AICTE Section 8.3)</caption>
                        <thead>
                            <tr>
                                <th scope="col">NBA Graduate Attribute (AICTE Sec 8.3)</th>
                                <th scope="col">ArQbit Internship Activity</th>
                                <th scope="col">Expected Outcome</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">1. Engineering Knowledge &amp; Problem Analysis</th>
                                <td data-label="ArQbit Internship Activity">Applying linear algebra, probability &amp;
                                    optimisation to quantum, AI &amp; systems solutions</td>
                                <td data-label="Expected Outcome">Analyse circuits, models &amp; systems for accuracy,
                                    cost &amp; security trade-offs</td>
                            </tr>
                            <tr>
                                <th scope="row">2. Design / Development of Solutions</th>
                                <td data-label="ArQbit Internship Activity">Designing LLM, agentic, vision &amp; edge
                                    pipelines, secure cloud services &amp; UIs</td>
                                <td data-label="Expected Outcome">Build modular, tested, end-to-end systems within
                                    resource &amp; safety constraints</td>
                            </tr>
                            <tr>
                                <th scope="row">3. Modern Tool Usage</th>
                                <td data-label="ArQbit Internship Activity">Hands-on work with Qiskit, PyTorch, LLM
                                    frameworks, ROS, Docker, cloud &amp; CI/CD</td>
                                <td data-label="Expected Outcome">Proficiency in modern AI, quantum, cloud &amp; MLOps
                                    tooling</td>
                            </tr>
                            <tr>
                                <th scope="row">4. Ethics, Communication &amp; Life-Long Learning</th>
                                <td data-label="ArQbit Internship Activity">Daily logs, fair baselines, cited sources
                                    &amp; honest reporting of limitations</td>
                                <td data-label="Expected Outcome">Professional integrity, technical communication &amp;
                                    lifelong learning readiness</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="grid-3 reveal-stagger">
                    <div className="card">
                        <span className="card-kicker">Before You Join • Formats 1–4</span>
                        <ul className="clean-list">
                            <li><strong>Format 1:</strong> Student Internship Application</li>
                            <li><strong>Format 2:</strong> Request Letter from Institute (TPO)</li>
                            <li><strong>Format 3:</strong> Internship Synopsis &amp; Agreement</li>
                            <li><strong>Format 4:</strong> Relieving Letter of Student &amp; Industry</li>
                        </ul>
                    </div>
                    <div className="card">
                        <span className="card-kicker">During Internship • Formats 5 &amp; 10</span>
                        <ul className="clean-list">
                            <li><strong>Format 5:</strong> Student’s Daily Diary / Daily Work Log</li>
                            <li><strong>Format 10:</strong> Month-Wise Attested Attendance Sheet</li>
                            <li><strong>Monitoring:</strong> ArQbit Supervisor + Faculty Mentor / TPO (max 1 day leave
                                in 4-week, 2 days in 6-week)</li>
                        </ul>
                    </div>
                    <div className="card">
                        <span className="card-kicker">After Completion • Formats 6–9</span>
                        <ul className="clean-list">
                            <li><strong>Format 6:</strong> Supervisor Evaluation of Intern</li>
                            <li><strong>Format 7:</strong> Student Feedback of Internship</li>
                            <li><strong>Format 8:</strong> Proforma for Evaluation by Institute</li>
                            <li><strong>Format 9:</strong> Internship Evaluation Report &amp; Viva-Voce</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-md">
                    <a href="/assets/docs/r2i-quantum-ai-brochure.pdf" target="_blank" rel="noopener noreferrer"
                        className="btn btn-purple">
                        <span>View Complete R2I Brochure &amp; All 10 AICTE Formats</span>
                        <span className="btn-arrow" aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </section>
<section className="panel panel-soft" id="school" aria-labelledby="school-heading">
            <div className="section-top reveal">
                <div className="section-header-copy">
                    <span className="section-pill"><span className="section-pill-num">06</span> — AI School</span>
                    <h2 id="school-heading">AI Learning from <span className="accent-purple">LKG to Class 12</span></h2>
                    <p>Learn • Build • Research • Innovate • Impact — Five structured stages culminating in the District
                        AI Competition mentored by IIT, NIT, Jadavpur University, and industry experts.</p>
                </div>
            </div>

            <div className="table-wrapper reveal" tabIndex={0} role="region"
                aria-label="ArQbit Quantum AI School curriculum stages">
                <table className="data-table">
                    <caption>Five-Stage School Progression (LKG to Class 12)</caption>
                    <thead>
                        <tr>
                            <th scope="col">Stage</th>
                            <th scope="col">Classes</th>
                            <th scope="col">What Students Learn</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Foundation</th>
                            <td data-label="Classes">LKG to 2</td>
                            <td data-label="What Students Learn">AI for kids, stories with AI, smart games and
                                creativity</td>
                        </tr>
                        <tr>
                            <th scope="row">Explorer</th>
                            <td data-label="Classes">3 to 5</td>
                            <td data-label="What Students Learn">AI basics, visual coding, smart apps and fun with AI
                            </td>
                        </tr>
                        <tr>
                            <th scope="row">Builder</th>
                            <td data-label="Classes">6 to 8</td>
                            <td data-label="What Students Learn">AI and logic, Scratch with AI, mini projects and
                                problem solving</td>
                        </tr>
                        <tr>
                            <th scope="row">Innovator</th>
                            <td data-label="Classes">9 to 10</td>
                            <td data-label="What Students Learn">Python for AI, machine learning, real-world projects,
                                data and AI tools</td>
                        </tr>
                        <tr>
                            <th scope="row">Creator</th>
                            <td data-label="Classes">11 to 12</td>
                            <td data-label="What Students Learn">Advanced AI, deep learning, AI research and building AI
                                solutions</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="subsection reveal">
                <h3 className="subsection-title">District AI Competition &amp; Mentorship Panel</h3>
                <ol className="process-flow reveal-stagger" aria-label="District AI Competition stages">
                    <li className="process-step">
                        <span className="process-step-num">Stage 01</span>
                        <span className="process-step-label">Register (Schools enrol)</span>
                    </li>
                    <li className="process-step">
                        <span className="process-step-num">Stage 02</span>
                        <span className="process-step-label">Projects (Build AI models)</span>
                    </li>
                    <li className="process-step">
                        <span className="process-step-num">Stage 03</span>
                        <span className="process-step-label">District Round (Expert judging)</span>
                    </li>
                    <li className="process-step">
                        <span className="process-step-num">Stage 04</span>
                        <span className="process-step-label">Selection (State &amp; national)</span>
                    </li>
                    <li className="process-step process-step--highlight">
                        <span className="process-step-num">Stage 05</span>
                        <span className="process-step-label">Recognition (AI Model School awards)</span>
                    </li>
                </ol>

                <div className="grid-4 reveal-stagger">
                    <div className="card card--white">
                        <span className="card-kicker">IIT Mentors</span>
                        <h4>Technical Excellence</h4>
                        <p>AI &amp; tech innovation, advanced projects, and research guidance.</p>
                    </div>
                    <div className="card card--white">
                        <span className="card-kicker">NIT Mentors</span>
                        <h4>Applied Research</h4>
                        <p>Practical innovation, engineering solutions, and prototype development.</p>
                    </div>
                    <div className="card card--white">
                        <span className="card-kicker">JU Mentors</span>
                        <h4>Research &amp; Innovation</h4>
                        <p>Research orientation, publication support, and innovation thinking.</p>
                    </div>
                    <div className="card card--white">
                        <span className="card-kicker">Industry Experts</span>
                        <h4>Real-World Impact</h4>
                        <p>Industry exposure, product mentorship, and startup guidance.</p>
                    </div>
                </div>
            </div>
        </section>
      <DocumentsSection />
    </>
  );
}