/* ==========================================================================
   ArQbit Technologies Pvt. Ltd. — Navigation & Scrollspy Module
   Sticky header state · Active section indicator · Accessible <dialog> drawer
   ========================================================================== */

(() => {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       1. Header State & Active Scrollspy Links
       ---------------------------------------------------------------------- */
    const initHeaderAndScrollspy = () => {
        const headerEl = document.getElementById('site-header');
        const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
        const drawerLinks = Array.from(document.querySelectorAll('.drawer-links a'));
        const allLinks = [...navLinks, ...drawerLinks];

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';

        const sectionIds = Array.from(
            new Set(
                allLinks
                    .map((link) => link.getAttribute('href'))
                    .filter((href) => href && href.startsWith('#') && href.length > 1)
            )
        );
        const sections = sectionIds
            .map((id) => document.querySelector(id))
            .filter(Boolean);

        let ticking = false;

        const update = () => {
            const scrollTop = window.scrollY;
            if (headerEl) {
                headerEl.classList.toggle('scrolled', scrollTop > 18);
            }

            let activeId = '';
            for (const sec of sections) {
                if (scrollTop >= sec.offsetTop - 160) {
                    activeId = `#${sec.id}`;
                }
            }

            for (const link of allLinks) {
                const href = link.getAttribute('href') || '';
                if (href.startsWith('#')) {
                    if (href === activeId) {
                        link.setAttribute('aria-current', 'true');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                } else {
                    const [linkPage, linkHash] = href.split('#');
                    const normalizedLinkPage = linkPage || 'index.html';
                    if (normalizedLinkPage === currentPage && !linkHash) {
                        link.setAttribute('aria-current', 'page');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                }
            }

            ticking = false;
        };

        window.addEventListener(
            'scroll',
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(update);
                    ticking = true;
                }
            },
            { passive: true }
        );

        update();
    };

    /* ----------------------------------------------------------------------
       2. Accessible Slide-In Navigation Drawer (<dialog>)
       ---------------------------------------------------------------------- */
    const initDrawer = () => {
        const drawer = document.getElementById('mobile-drawer');
        const openBtn = document.getElementById('menu-open-btn');
        const closeBtn = document.getElementById('menu-close-btn');
        const backdropHit = document.getElementById('drawer-backdrop-hit');
        if (!drawer || !openBtn || !closeBtn) return;

        let isClosing = false;

        const openDrawer = () => {
            if (drawer.open) return;
            drawer.classList.remove('closing');
            drawer.showModal();
            openBtn.setAttribute('aria-expanded', 'true');
        };

        const closeDrawer = () => {
            if (!drawer.open || isClosing) return;
            if (prefersReducedMotion()) {
                drawer.close();
                openBtn.setAttribute('aria-expanded', 'false');
                return;
            }
            isClosing = true;
            drawer.classList.add('closing');
            window.setTimeout(() => {
                drawer.close();
                drawer.classList.remove('closing');
                openBtn.setAttribute('aria-expanded', 'false');
                isClosing = false;
            }, 240);
        };

        openBtn.addEventListener('click', openDrawer);
        closeBtn.addEventListener('click', closeDrawer);
        if (backdropHit) {
            backdropHit.addEventListener('click', closeDrawer);
        }

        drawer.addEventListener('cancel', (event) => {
            if (event.cancelable) {
                event.preventDefault();
                closeDrawer();
            }
        });

        drawer.addEventListener('close', () => {
            openBtn.setAttribute('aria-expanded', 'false');
        });

        drawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                closeDrawer();
            });
        });
    };

    /* ----------------------------------------------------------------------
       Bootstrap
       ---------------------------------------------------------------------- */
    initHeaderAndScrollspy();
    initDrawer();
})();
