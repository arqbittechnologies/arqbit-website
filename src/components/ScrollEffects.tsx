'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('js-ready');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const video = document.getElementById('hero-video') as HTMLVideoElement | null;
    if (video && reduced) {
      video.pause();
    }

    const targets = document.querySelectorAll('.reveal, .reveal-stagger, .reveal-media');
    let revealObserver: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const observeTargets = () => {
      const els = document.querySelectorAll('.reveal, .reveal-stagger, .reveal-media');
      if (reduced || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          revealObserver?.observe(el);
        }
      });
    };

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
    } else {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            if (
              el.classList.contains('reveal-stagger') &&
              !el.classList.contains('leadership-grid')
            ) {
              Array.from(el.children).forEach((child, idx) => {
                (child as HTMLElement).style.transitionDelay = `${Math.min(
                  idx * 85,
                  425
                )}ms`;
              });
            }
            el.classList.add('is-visible');
            obs.unobserve(el);
          });
        },
        { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
      );

      observeTargets();

      const mainEl = document.getElementById('main-content');
      if (mainEl && 'MutationObserver' in window) {
        mutationObserver = new MutationObserver(() => {
          observeTargets();
        });
        mutationObserver.observe(mainEl, { childList: true, subtree: true });
      }
    }

    // Stat counters
    const statEls = Array.from(
      document.querySelectorAll<HTMLElement>('.hero-stat-value[data-count]')
    );
    let statsObserver: IntersectionObserver | null = null;

    const animateStats = () => {
      statEls.forEach((el, idx) => {
        const target = parseInt(el.dataset.count || '', 10);
        const suffix = el.dataset.suffix || '';
        if (Number.isNaN(target)) return;
        if (reduced) {
          el.textContent = `${target}${suffix}`;
          return;
        }
        window.setTimeout(() => {
          let start: number | null = null;
          const duration = 1400;
          const tick = (now: number) => {
            if (start === null) start = now;
            const elapsed = Math.min(Math.max((now - start) / duration, 0), 1);
            const eased = 1 - Math.pow(1 - elapsed, 4);
            el.textContent = `${Math.round(eased * target)}${suffix}`;
            if (elapsed < 1) {
              window.requestAnimationFrame(tick);
            } else {
              el.textContent = `${target}${suffix}`;
            }
          };
          window.requestAnimationFrame(tick);
        }, 180 + idx * 90);
      });
    };

    const statsContainer = document.querySelector('.hero-stats');
    if (statsContainer && statEls.length) {
      if (reduced || !('IntersectionObserver' in window)) {
        animateStats();
      } else {
        statsObserver = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              animateStats();
              obs.unobserve(entry.target);
            });
          },
          { threshold: 0.2 }
        );
        statsObserver.observe(statsContainer);
      }
    }

    // Subtle scroll-linked parallax
    let ticking = false;
    const parallaxTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.hero-panel-video, .visual-showcase-media img, .case-feature-mat img'
      )
    );

    const onScroll = () => {
      if (ticking || reduced) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const vh = window.innerHeight;
        for (const el of parallaxTargets) {
          const container = el.parentElement;
          if (!container) continue;
          const rect = container.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) continue;
          const centerProgress =
            (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
          const offset = Math.max(Math.min(centerProgress * -10, 12), -12);
          el.style.transform = `translate3d(0, ${offset.toFixed(
            2
          )}px, 0) scale(1.03)`;
        }
        ticking = false;
      });
    };

    if (!reduced && parallaxTargets.length) {
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    return () => {
      revealObserver?.disconnect();
      mutationObserver?.disconnect();
      statsObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  return null;
}
