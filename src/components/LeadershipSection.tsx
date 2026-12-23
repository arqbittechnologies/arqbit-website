'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LEADERSHIP_TEAM, ScientistProfile } from '@/data/site';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

type CardVariant = 'split' | 'rail' | 'offset';

const CARD_VARIANTS: CardVariant[] = [
  'split',
  'rail',
  'offset',
  'rail',
  'offset',
];

function PortraitFrame({
  member,
  delayBase,
}: {
  member: ScientistProfile;
  delayBase: number;
}) {
  return (
    <motion.div
      className="ed-portrait-frame"
      initial={{ opacity: 0, clipPath: 'inset(10% 0% 10% 0% round 10px)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 10px)' }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.75, delay: delayBase + 0.1, ease: EASE_OUT }}
    >
      {member.image ? (
        <img
          src={member.image}
          alt={member.name}
          className="ed-portrait-img"
          loading="lazy"
        />
      ) : (
        <div className="ed-monogram-box" aria-hidden="true">
          <span>{member.monogram}</span>
        </div>
      )}
    </motion.div>
  );
}

export function LeadershipSection() {
  return (
    <section
      className="panel ed-leadership"
      id="leadership"
      aria-labelledby="leadership-heading"
    >
      <div className="ed-header">
        <motion.span
          className="ed-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <span className="ed-eyebrow-num">07</span> — Research Scientists
        </motion.span>

        <motion.h2
          id="leadership-heading"
          className="ed-heading"
          initial={{ opacity: 0, y: 22, clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT }}
        >
          Meet Our{' '}
          <span className="ed-heading-accent">Research &amp; Leadership Team</span>
        </motion.h2>

        <motion.p
          className="ed-intro"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
        >
          Multidisciplinary scientists and engineers advancing Quantum AI,
          Post-Quantum Cryptography, Silicon Co-Design, and Autonomous Systems.
        </motion.p>

        <motion.div
          className="ed-divider"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.75, delay: 0.22, ease: EASE_OUT }}
        />
      </div>

      <div className="ed-grid">
        {LEADERSHIP_TEAM.map((member, idx) => {
          const variant = CARD_VARIANTS[idx % CARD_VARIANTS.length];
          const delayBase = idx * 0.1;

          return (
            <motion.article
              key={member.name}
              className={`ed-card ed-card--${variant}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, delay: delayBase, ease: EASE_OUT }}
            >
              <motion.div
                className="ed-card-topbar"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: delayBase + 0.18,
                  ease: EASE_OUT,
                }}
              >
                <span className="ed-index">{member.index}</span>
                <span className={`ed-badge ed-badge--${member.badgeVariant}`}>
                  {member.badge}
                </span>
              </motion.div>

              {variant === 'split' ? (
                <div className="ed-split-media">
                  <PortraitFrame member={member} delayBase={delayBase} />
                  <div className="ed-split-aside" aria-hidden="true">
                    <span className="ed-aside-tag">R&amp;D Lead</span>
                    <span className="ed-aside-line" />
                    <span className="ed-aside-code">ARQBIT</span>
                  </div>
                </div>
              ) : variant === 'rail' ? (
                <div className="ed-rail-media">
                  <div className="ed-vertical-rail" aria-hidden="true">
                    <span>{member.index}</span>
                  </div>
                  <PortraitFrame member={member} delayBase={delayBase} />
                </div>
              ) : (
                <div className="ed-offset-media">
                  <div className="ed-offset-backplate" aria-hidden="true" />
                  <PortraitFrame member={member} delayBase={delayBase} />
                </div>
              )}

              <motion.div
                className="ed-card-body"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: delayBase + 0.24,
                  ease: EASE_OUT,
                }}
              >
                <h3 className="ed-name">{member.name}</h3>
                <p className="ed-role">{member.role}</p>
                <p className="ed-bio">
                  <strong className="ed-spec-label">Specialization:</strong>{' '}
                  {member.specialization}
                </p>
              </motion.div>

              <div className="ed-card-footer">
                <Link href="/contact" className="ed-link">
                  <span>Research Collaboration</span>
                  <span className="ed-link-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
