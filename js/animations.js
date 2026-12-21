/* ==========================================================================
   ArQbit Technologies Pvt. Ltd. — Animations & Scroll-Driven Motion Module
   Scroll reveals · Fast marquee view-timeline fallback · Hero stat counters
   ========================================================================== */

(() => {
    'use strict';

    document.documentElement.classList.add('js-ready');

    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       1. IntersectionObserver Scroll Reveals
       ---------------------------------------------------------------------- */
    const initScrollReveals = () => {
        const targets = document.querySelectorAll(
            '.reveal, .reveal-stagger, .reveal-media'
        );
        if (!targets.length) return;

        if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
            targets.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    if (
                        el.classList.contains('reveal-stagger') &&
                        !el.classList.contains('leadership-grid')
                    ) {
                        Array.from(el.children).forEach((child, idx) => {
                            child.style.transitionDelay = `${Math.min(idx * 50, 300)}ms`;
                        });
                    }
                    el.classList.add('is-visible');
                    obs.unobserve(el);
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
        );

        targets.forEach((el) => observer.observe(el));
    };

    /* ----------------------------------------------------------------------
       2. Fast Scroll-Driven Marquee JS Fallback (when view() is missing)
       ---------------------------------------------------------------------- */
    const initMarqueeFallback = () => {
        const bands = Array.from(document.querySelectorAll('.marquee-band'));
        if (!bands.length || prefersReducedMotion()) return;

        const nativeSupported =
            typeof CSS !== 'undefined' &&
            CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
        if (nativeSupported) return;

        let ticking = false;

        const updateMarquees = () => {
            const vh = window.innerHeight;
            bands.forEach((band) => {
                const track = band.querySelector('.marquee-track[data-marquee-dir]');
                if (!track) return;
                const rect = band.getBoundingClientRect();
                const total = vh + rect.height;
                const progress = Math.min(Math.max((vh - rect.top) / total, 0), 1);
                const dir = track.dataset.marqueeDir;
                const shift =
                    dir === 'right' ? -33.333 + progress * 33.333 : -progress * 33.333;
                track.style.transform = `translate3d(${shift}%, 0, 0)`;
            });
            ticking = false;
        };

        window.addEventListener(
            'scroll',
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(updateMarquees);
                    ticking = true;
                }
            },
            { passive: true }
        );

        updateMarquees();
    };

    /* ----------------------------------------------------------------------
       3. Hero Stat Count-Up Animation (0 -> Target on Entry)
       ---------------------------------------------------------------------- */
    const initStatCounters = () => {
        const statEls = Array.from(
            document.querySelectorAll('.hero-stat-value[data-count]')
        );
        if (!statEls.length) return;

        const renderFinal = (el) => {
            const target = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || '';
            if (!Number.isNaN(target)) {
                el.textContent = `${target}${suffix}`;
            }
        };

        if (prefersReducedMotion()) {
            statEls.forEach(renderFinal);
            return;
        }

        const animateCount = (el, delay = 0) => {
            const target = parseInt(el.dataset.count, 10);
            if (Number.isNaN(target)) return;
            const suffix = el.dataset.suffix || '';
            const duration = 1400;

            window.setTimeout(() => {
                let start = null;
                const tick = (now) => {
                    if (start === null) start = now;
                    const elapsed = Math.min(Math.max((now - start) / duration, 0), 1);
                    // Ease-out quart for crisp smooth deceleration into final digit
                    const eased = 1 - Math.pow(1 - elapsed, 4);
                    const value = Math.max(0, Math.round(eased * target));
                    el.textContent = `${value}${suffix}`;
                    if (elapsed < 1) {
                        window.requestAnimationFrame(tick);
                    } else {
                        el.textContent = `${target}${suffix}`;
                    }
                };
                window.requestAnimationFrame(tick);
            }, delay);
        };

        const statsContainer = document.querySelector('.hero-stats');
        if (!statsContainer || !('IntersectionObserver' in window)) {
            statEls.forEach((el, idx) => animateCount(el, 220 + idx * 90));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    statEls.forEach((el, idx) => animateCount(el, 180 + idx * 90));
                    obs.unobserve(entry.target);
                });
            },
            { threshold: 0.2 }
        );
        observer.observe(statsContainer);
    };

    /* ----------------------------------------------------------------------
       Bootstrap
       ---------------------------------------------------------------------- */
    initScrollReveals();
    initMarqueeFallback();
    initStatCounters();
})();
