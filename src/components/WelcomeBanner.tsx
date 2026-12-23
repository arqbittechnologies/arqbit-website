'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface WelcomeTrack {
  id: string;
  label: string;
  summary: string;
  href: string;
  cta: string;
}

const WELCOME_TRACKS: WelcomeTrack[] = [
  {
    id: 'ecosystem',
    label: '3D Network Ecosystem',
    summary:
      'Explore our interactive 3D aerospace topology across GEO/LEO, HAPS, RIS, Terrestrial, and Underwater layers.',
    href: '/#ecosystem',
    cta: 'Launch 3D View',
  },
  {
    id: 'capabilities',
    label: '9 R&D Capabilities',
    summary:
      'Quantum Computing, QML, Post-Quantum Cryptography, AI Chip Co-Design, Agentic AI & Sustainable Systems.',
    href: '/capabilities',
    cta: 'Explore Capabilities',
  },
  {
    id: 'programs',
    label: 'R2I Internship & School',
    summary:
      'AICTE-aligned research internships for university cohorts and Quantum AI School programs (LKG–12).',
    href: '/programs',
    cta: 'View Programs',
  },
  {
    id: 'team',
    label: 'Research Team',
    summary:
      'Connect directly with our R&D scientists for sponsored sprints, prototypes, and technical partnerships.',
    href: '/#leadership',
    cta: 'Meet the Team',
  },
];

export function WelcomeBanner() {
  const [open, setOpen] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<string>('ecosystem');

  useEffect(() => {
    try {
      const dismissed = window.sessionStorage.getItem('arqbit_welcome_dismissed');
      if (!dismissed) {
        const timer = window.setTimeout(() => setOpen(true), 450);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem('arqbit_welcome_dismissed', '1');
    } catch {
      // ignore storage errors
    }
  };

  const activeTrack =
    WELCOME_TRACKS.find((t) => t.id === activeTrackId) ?? WELCOME_TRACKS[0];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="welcome-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
          >
            <motion.div
              className="welcome-card"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Branded Header */}
              <div className="welcome-top">
                <div className="welcome-brand-row">
                  <span className="welcome-logo-plate">
                    <img
                      src="/assets/images/logo_arqbit-01.svg"
                      alt="ArQbit Quantum AI"
                      className="welcome-logo-img"
                    />
                  </span>
                  <img
                    src="/assets/icons/brand-mark.svg"
                    alt=""
                    className="welcome-mark-icon"
                    aria-hidden="true"
                  />
                </div>
                <button
                  type="button"
                  className="welcome-close"
                  onClick={dismiss}
                  aria-label="Close welcome message"
                >
                  ×
                </button>
              </div>

              <div className="welcome-grid">
                <div className="welcome-copy">
                  <span className="welcome-eyebrow">
                    ArQbit Technologies Pvt. Ltd. • Evidence, Not Hype
                  </span>
                  <h2 id="welcome-title" className="welcome-title">
                    Welcome to{' '}
                    <span className="accent-purple">ArQbit Quantum AI</span>
                  </h2>
                  <p className="welcome-lead">
                    India’s evidence-led deep-tech R&amp;D partner bridging
                    theory to Lab-to-Fab prototypes. Choose what you would like
                    to explore first:
                  </p>

                  {/* Interactive Track Selector */}
                  <div
                    className="welcome-tracks"
                    role="tablist"
                    aria-label="Explore ArQbit areas"
                  >
                    {WELCOME_TRACKS.map((track) => (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={activeTrackId === track.id}
                        className="welcome-track-btn"
                        onClick={() => setActiveTrackId(track.id)}
                      >
                        {track.label}
                      </button>
                    ))}
                  </div>

                  <div className="welcome-preview">
                    <p>{activeTrack.summary}</p>
                    <div className="welcome-actions">
                      <Link
                        href={activeTrack.href}
                        className="btn btn-dark btn--compact"
                        onClick={dismiss}
                      >
                        <span>{activeTrack.cta}</span>
                        <span className="btn-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                      <button
                        type="button"
                        className="btn btn-light-outline btn--compact"
                        onClick={dismiss}
                      >
                        <span>Browse Site</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Branded Quantum Computer Visual */}
                <div className="welcome-visual">
                  <img
                    src="/assets/images/quantum-computer.jpg"
                    alt="ArQbit Cryogenic Quantum Computer System"
                    className="welcome-quantum-img"
                  />
                  <span className="welcome-visual-caption">
                    Quantum AI &amp; Cryogenic Systems
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!open && (
        <button
          type="button"
          className="welcome-reopen"
          onClick={() => setOpen(true)}
          aria-label="Open ArQbit welcome guide"
        >
          <img
            src="/assets/icons/brand-mark.svg"
            alt=""
            className="welcome-reopen-icon"
            aria-hidden="true"
          />
          <span>Welcome Guide</span>
        </button>
      )}
    </>
  );
}
