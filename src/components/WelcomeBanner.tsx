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
            className="welcome-popup"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-labelledby="welcome-title"
          >
            <div className="welcome-top">
              <div className="welcome-brand-row">
                <img
                  src="/assets/images/logo_arqbit-01.svg"
                  alt="ArQbit Quantum AI"
                  className="welcome-logo-img"
                />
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

            <div className="welcome-mini-body">
              <img
                src="/assets/images/quantum-computer.jpg"
                alt="ArQbit Quantum Computer"
                className="welcome-mini-thumb"
              />
              <div>
                <h2 id="welcome-title" className="welcome-mini-title">
                  Welcome to <span className="accent-purple">ArQbit</span>
                </h2>
                <p className="welcome-mini-sub">
                  Evidence-led Quantum AI &amp; Deep-Tech R&amp;D.
                </p>
              </div>
            </div>

            <div
              className="welcome-tracks"
              role="tablist"
              aria-label="Quick links"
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
              <Link
                href={activeTrack.href}
                className="btn btn-dark btn--compact"
                onClick={dismiss}
              >
                <span>Explore {activeTrack.label}</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {!open && (
        <button
          type="button"
          className="welcome-reopen"
          onClick={() => setOpen(true)}
          aria-label="Open ArQbit welcome message"
        >
          <img
            src="/assets/icons/brand-mark.svg"
            alt=""
            className="welcome-reopen-icon"
            aria-hidden="true"
          />
          <span>Welcome</span>
        </button>
      )}
    </>
  );
}
