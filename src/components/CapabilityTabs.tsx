'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { KeyboardEvent, useRef, useState } from 'react';

interface CapabilityTab {
  id: number;
  tabLabel: string;
  title: string;
  paragraphs: Array<{ lead: string; text: string }>;
  differentiatorLead: string;
  differentiatorText: string;
}

const CAPABILITY_TABS: CapabilityTab[] = [
  {
    id: 0,
    tabLabel: '01 EdTech',
    title: '01 EdTech & Talent Development',
    paragraphs: [
      {
        lead: 'Pipeline:',
        text: '1. Foundation (Quantum AI) → 2. Practitioner (Guided projects & code reviews) → 3. R&D Intern (Live partner workstream) → 4. R&D Engineer (Prototype developer).',
      },
      {
        lead: 'Learning Tracks:',
        text: 'Quantum & Security (QC, QML, PQC) • AI & Data (CV, LLMs, Agentic AI, XAI, Analytics) • Silicon & Systems (AI/QML chip design, digital twins, blockchain traceability) • Field & Sustainability (Drones, robotics, sensor fusion, green engineering).',
      },
      {
        lead: 'Formats:',
        text: 'Workshop (exercises & code), Research Internship (supervised project & repo), Company Cohort (tailored track & benchmark report), Campus Co-Creation Lab (linked lab & supervised cohorts).',
      },
    ],
    differentiatorLead: 'Our Differentiator — Portfolio-as-Credential:',
    differentiatorText:
      'Every participant finishes with a reproducible code repository, a benchmark report, and a mentor review that employers can verify directly.',
  },
  {
    id: 1,
    tabLabel: '02 Quantum Computing',
    title: '02 Quantum Computing',
    paragraphs: [
      {
        lead: 'What We Do:',
        text: 'Fundamentals & circuit-design training (Qiskit, PennyLane), noise-aware variational/hybrid prototyping with qubit/depth/gate estimation, and readiness assessments with quantum-inspired classical baselines.',
      },
      {
        lead: 'Deliverables:',
        text: 'Readiness Report (scored scorecard) • Reference Circuits (documented repo & notebooks) • Benchmark Package (quantum, hybrid & classical side by side) • Resource Estimate (qubits, depth, shots, energy) • Team Workshop.',
      },
      {
        lead: 'Use-Case Outlook:',
        text: 'Optimisation (near-term hybrid/quantum-inspired), ML (exploratory QML ablations), Materials & Chemistry (longer-term fault-tolerant), Security (handled via PQC practice).',
      },
    ],
    differentiatorLead: 'Our Differentiator — Resource & Noise Card:',
    differentiatorText:
      'Every quantum result ships with a one-page card detailing qubits, depth, shots, noise degradation, and the classical baseline. Tools: Python, Qiskit, PennyLane, PyTorch, NumPy.',
  },
  {
    id: 2,
    tabLabel: '03 QML',
    title: '03 Quantum Machine Learning (QML)',
    paragraphs: [
      {
        lead: 'Five-Step QML Protocol:',
        text: '1. Split (fixed train/val/test) → 2. Baseline (tuned classical model) → 3. Add Quantum (one stage at a time) → 4. Ablate (remove & compare) → 5. Report (repeated runs & intervals).',
      },
      {
        lead: 'Application Areas:',
        text: 'Medical imaging (multimodal fusion across radiography, histopathology, ultrasound), Imbalanced data (GAN & QGAN synthesis), Sensor & signal data (angle-encoded hybrid classifiers), Image quality (variational denoisers).',
      },
    ],
    differentiatorLead: 'Our Differentiator — Ablation-First Hybrid Design:',
    differentiatorText:
      'The quantum stage is a removable plug-in. If removing it does not hurt performance, the partner learns early and keeps the simpler classical model.',
  },
  {
    id: 3,
    tabLabel: '04 Classical ML',
    title: '04 Classical Machine Learning',
    paragraphs: [
      {
        lead: 'Five-Step Baseline:',
        text: '1. Data (provenance & quality) → 2. Split (fixed train/val/test) → 3. Tune (strong models & repeated runs) → 4. Explain (what drives predictions) → 5. Monitor (drift & retraining plan).',
      },
      {
        lead: 'Deliverables:',
        text: 'Baseline Model Package (code repo & fixed split) • Validation Report (metrics, intervals, failure cases) • Explainability Report • Analytics Brief (business & risk findings).',
      },
    ],
    differentiatorLead: 'Our Differentiator — Tuned-Baseline First:',
    differentiatorText:
      'Every model starts from a properly tuned classical baseline checked for provenance, subgroup performance, and explainability. Tools: Python, PyTorch, TensorFlow, gradient boosting.',
  },
  {
    id: 4,
    tabLabel: '05 Agentic AI',
    title: '05 Agentic AI',
    paragraphs: [
      {
        lead: 'Five-Step Workflow:',
        text: '1. Scope (tools & data limits) → 2. Build (agent & prompts) → 3. Guardrail (human-in-the-loop mode) → 4. Evaluate (vs non-agentic baseline) → 5. Monitor (logs & drift).',
      },
      {
        lead: 'Capabilities & Deliverables:',
        text: 'Task-specific LLM/RAG pipelines, multi-step tool-using agents, industrial digital twins, Workflow Design Brief, Working Prototype, Evaluation Report, and Oversight & Failure Log.',
      },
    ],
    differentiatorLead: 'Our Differentiator — Human-in-the-Loop by Default:',
    differentiatorText:
      'Autonomous workflows ship with human-oversight mode, full action logs, and documented failure modes while partner data stays under partner control.',
  },
  {
    id: 5,
    tabLabel: '06 AI Chip Design',
    title: '06 AI Chip Design',
    paragraphs: [
      {
        lead: 'Algorithm-to-Silicon Pipeline:',
        text: '1. Model (train & validate) → 2. Profile (ops, memory, precision) → 3. Compress (quantise & prune) → 4. Map (target accelerator) → 5. Verify (accuracy vs power).',
      },
      {
        lead: 'Deliverables:',
        text: 'Hardware-Aware Model Sheet (params, ops, memory, precision, latency, power targets) • Compression Study • Architecture Brief for silicon teams • Edge Inference Profile.',
      },
    ],
    differentiatorLead: 'Our Differentiator — Hardware-Aware Model Sheet:',
    differentiatorText:
      'Travels with every model so silicon teams get exact numbers on day one and software teams see hardware limits early.',
  },
  {
    id: 6,
    tabLabel: '07 Post-Quantum Crypto',
    title: '07 Post-Quantum Cryptography (PQC)',
    paragraphs: [
      {
        lead: 'Crypto-Agility Pathway:',
        text: '1. Inventory (public-key uses) → 2. Prioritise (data lifetime & exposure) → 3. Pilot (hybrid classical + PQ) → 4. Migrate (phased roll-out with rollback) → 5. Monitor.',
      },
      {
        lead: 'Standards & Primitive Guidance:',
        text: 'RSA/DH/ECC → NIST FIPS 203 (ML-KEM) & FIPS 204 (ML-DSA) • AES-128 → 256-bit keys for long-lived data • SHA-2/SHA-3 → keep & use FIPS 205 (SLH-DSA) hash-based signatures.',
      },
    ],
    differentiatorLead: 'Our Differentiator — Edge-Budgeted PQC:',
    differentiatorText:
      'We publish a Performance Budget (latency, memory, battery, bandwidth) for each device class so PQ security never silently breaks a drone, sensor, or robot.',
  },
  {
    id: 7,
    tabLabel: '08 Robotics & Drones',
    title: '08 Robotics & Drones',
    paragraphs: [
      {
        lead: 'One Tested Loop:',
        text: '1. Sense (drones, IoT & multispectral imagery) → 2. Decide (AI on edge or cloud) → 3. Act (robot or operator action) → 4. Fallback (logged human override).',
      },
      {
        lead: 'Applications & Metrics:',
        text: 'Infrastructure (crack/corrosion recall & false-alarm rate) • Industrial Operations (defect catch rate, throughput, intervention rate) • Field Surveying (detection accuracy vs ground truth, area per flight).',
      },
    ],
    differentiatorLead: 'Our Differentiator — Field Safety by Design:',
    differentiatorText:
      'Human-oversight mode, documented failure modes, and PQ-secured links ship with every autonomous workflow.',
  },
  {
    id: 8,
    tabLabel: '09 Sustainable Eng.',
    title: '09 Sustainable Engineering',
    paragraphs: [
      {
        lead: 'Green Compute Budgeting:',
        text: '1. Measure (energy & compute per model) → 2. Trade off (accuracy vs footprint) → 3. Optimise (compress & right-size) → 4. Report (energy & hardware cost alongside accuracy).',
      },
      {
        lead: 'Focus Areas:',
        text: 'Agriculture & Land (crop stress & soil mapping) • Renewable Energy (edge monitoring of solar/wind assets) • Circular Systems & Infrastructure (digital twins & structural health).',
      },
    ],
    differentiatorLead: 'Our Differentiator — Green Compute Budgeting:',
    differentiatorText:
      'Every model is shipped with explicit energy, memory, and hardware cost metrics alongside accuracy.',
  },
];

export function CapabilityTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CAPABILITY_TABS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + CAPABILITY_TABS.length) % CAPABILITY_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = CAPABILITY_TABS.length - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      setActiveTab(nextIdx);
      tabRefs.current[nextIdx]?.focus({ preventScroll: true });
    }
  };

  return (
    <div className="tabs-wrapper reveal" id="capability-deep-dive">
      <div className="tabs-head">
        <h3>Capability Deep-Dive: Protocols, Deliverables &amp; Metrics</h3>
        <p>
          Select any of our 9 focus areas to inspect its exact workflow,
          deliverables, and differentiator from the Company Profile. Use
          Left/Right arrow keys to switch tabs.
        </p>
      </div>

      <div
        className="cap-tablist"
        role="tablist"
        aria-label="Nine core capability deep-dive"
      >
        {CAPABILITY_TABS.map((tab, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              className="cap-tab"
              role="tab"
              id={`cap-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`cap-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {CAPABILITY_TABS.map((tab, idx) => {
          if (activeTab !== idx) return null;
          return (
            <motion.div
              key={tab.id}
              className="cap-panel"
              role="tabpanel"
              id={`cap-panel-${tab.id}`}
              aria-labelledby={`cap-tab-${tab.id}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="cap-panel-content">
                <h4>{tab.title}</h4>
                {tab.paragraphs.map((p) => (
                  <p key={p.lead}>
                    <strong>{p.lead}</strong> {p.text}
                  </p>
                ))}
                <div className="diff-banner">
                  <strong>{tab.differentiatorLead}</strong>{' '}
                  {tab.differentiatorText}
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
