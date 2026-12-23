'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface WelcomeTrack {
  id: string;
  label: string;
  summary: string;
  href: string;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HEADING_WORDS = ['Welcome', 'to', 'ArQbit'];

const WELCOME_TRACKS: WelcomeTrack[] = [
  {
    id: 'capabilities',
    label: 'Capabilities',
    summary: '9 deep-tech R&D focus areas from Quantum AI to PQC & Silicon.',
    href: '/capabilities',
  },
  {
    id: 'programs',
    label: 'Programs',
    summary: 'AICTE R2I Internships & ArQbit Quantum AI School (LKG–12).',
    href: '/programs',
  },
  {
    id: 'team',
    label: 'Research Team',
    summary: 'Connect with our scientists for R&D sprints & prototypes.',
    href: '/#leadership',
  },
];

function TrackIcon({ id }: { id: string }) {
  if (id === 'capabilities') {
    return (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <circle cx="8" cy="8" r="2.2" />
        <ellipse cx="8" cy="8" rx="6.2" ry="2.6" transform="rotate(35 8 8)" />
        <ellipse cx="8" cy="8" rx="6.2" ry="2.6" transform="rotate(-35 8 8)" />
      </svg>
    );
  }
  if (id === 'programs') {
    return (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M2 5.5L8 2.5L14 5.5L8 8.5L2 5.5Z" />
        <path d="M4.2 7V11.2C4.2 12.2 5.9 13.2 8 13.2C10.1 13.2 11.8 12.2 11.8 11.2V7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle cx="6" cy="5.5" r="2.2" />
      <path d="M2.2 13C2.2 10.8 3.9 9.5 6 9.5C8.1 9.5 9.8 10.8 9.8 13" />
      <circle cx="11.5" cy="6.2" r="1.6" />
      <path d="M10.8 9.8C12.3 10 13.6 11.1 13.8 12.8" />
    </svg>
  );
}

export function WelcomeBanner() {
  const [open, setOpen] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<string>('capabilities');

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
          <motion.aside
            className="wb-card"
            initial={{ opacity: 0, scale: 0.78, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.78, y: 18 }}
            transition={{ duration: 0.48, ease: EASE_OUT }}
            style={{ transformOrigin: 'bottom right' }}
            role="dialog"
            aria-labelledby="wb-heading"
          >
            {/* Subtle scientific background grid & restrained drifting particles */}
            <div className="wb-grid-bg" aria-hidden="true" />
            <div className="wb-particles" aria-hidden="true">
              <span className="wb-particle wb-particle--1" />
              <span className="wb-particle wb-particle--2" />
              <span className="wb-particle wb-particle--3" />
            </div>

            {/* One-time subtle scanning line on entrance */}
            <motion.div
              className="wb-scanline"
              aria-hidden="true"
              initial={{ y: '-10%', opacity: 0 }}
              animate={{ y: '420%', opacity: [0, 0.55, 0] }}
              transition={{ duration: 0.95, delay: 0.22, ease: 'easeInOut' }}
            />

            {/* Animated SVG border draw */}
            <svg className="wb-border-svg" aria-hidden="true">
              <motion.rect
                x="1"
                y="1"
                width="calc(100% - 2px)"
                height="calc(100% - 2px)"
                rx="17"
                fill="none"
                stroke="#9A6B3E"
                strokeOpacity="0.42"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0.8 }}
                animate={{ pathLength: 1, opacity: 0.2 }}
                transition={{ duration: 0.85, delay: 0.1, ease: EASE_OUT }}
              />
            </svg>

            {/* Top Brand Row */}
            <div className="wb-top">
              <div className="wb-brand-group">
                <motion.div
                  className="wb-mark-orbit"
                  initial={{ rotate: -45, scale: 0.65, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  <img
                    src="/assets/icons/brand-mark.svg"
                    alt=""
                    className="wb-mark-img"
                    aria-hidden="true"
                  />
                  <span className="wb-orbit-dot" aria-hidden="true" />
                </motion.div>

                <motion.img
                  src="/assets/images/logo_arqbit-01.svg"
                  alt="ArQbit Technologies"
                  className="wb-logo-img"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.18, ease: EASE_OUT }}
                />
              </div>

              <button
                type="button"
                className="wb-close"
                onClick={dismiss}
                aria-label="Close welcome message"
              >
                ×
              </button>
            </div>

            {/* Status Indicator */}
            <motion.div
              className="wb-status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.28, ease: EASE_OUT }}
            >
              <span className="wb-status-dot" aria-hidden="true" />
              <span>EXPLORING THE FUTURE OF TECHNOLOGY</span>
            </motion.div>

            {/* Main Welcome Message + Quantum Thumbnail */}
            <div className="wb-hero-row">
              <div className="wb-copy">
                <h2 id="wb-heading" className="wb-heading">
                  {HEADING_WORDS.map((word, idx) => (
                    <motion.span
                      key={word}
                      className={`wb-word${
                        word === 'ArQbit' ? ' wb-word--accent' : ''
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.34 + idx * 0.06,
                        ease: EASE_OUT,
                      }}
                    >
                      {word}
                      {idx < HEADING_WORDS.length - 1 ? '\u00A0' : ''}
                    </motion.span>
                  ))}
                </h2>
                <motion.div
                  className="wb-underline"
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.56, ease: EASE_OUT }}
                />
                <motion.p
                  className="wb-lead"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.52, ease: EASE_OUT }}
                >
                  <strong>Curiosity meets the future.</strong> Explore the
                  ideas, research and innovations shaping tomorrow.
                </motion.p>
              </div>

              <motion.div
                className="wb-thumb-wrap"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.42, ease: EASE_OUT }}
              >
                <img
                  src="/assets/images/quantum-computer.jpg"
                  alt="ArQbit Cryogenic Quantum System"
                  className="wb-thumb-img"
                />
              </motion.div>
            </div>

            {/* Interactive Navigation Tabs */}
            <motion.div
              className="wb-tabs"
              role="tablist"
              aria-label="Explore ArQbit sections"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.64, ease: EASE_OUT }}
            >
              {WELCOME_TRACKS.map((track) => {
                const isSelected = activeTrackId === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`wb-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveTrackId(track.id)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="wb-active-tab"
                        className="wb-tab-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="wb-tab-content">
                      <span className="wb-tab-icon">
                        <TrackIcon id={track.id} />
                      </span>
                      <span>{track.label}</span>
                    </span>
                  </button>
                );
              })}
            </motion.div>

            {/* Tab Content Panel */}
            <motion.div
              className="wb-panel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.74, ease: EASE_OUT }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, x: 10, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -10, filter: 'blur(3px)' }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                >
                  <p className="wb-panel-text">{activeTrack.summary}</p>
                  <Link
                    href={activeTrack.href}
                    className="wb-explore-link"
                    onClick={dismiss}
                  >
                    <span>Explore {activeTrack.label}</span>
                    <span className="wb-explore-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Breathing Reopen Brand-Mark Pill */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            className="wb-reopen"
            onClick={() => setOpen(true)}
            aria-label="Open ArQbit welcome message"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <img
              src="/assets/icons/brand-mark.svg"
              alt=""
              className="wb-reopen-icon"
              aria-hidden="true"
            />
            <span>ArQbit</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
