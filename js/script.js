/* ==========================================================================
   ArQbit Technologies Pvt. Ltd. — Core Interactive Controls
   Video toggle · Native <dialog> lightbox · Accessible Tabs · Contact Form
   ========================================================================== */

(() => {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ArqbitContactConfig = {
        email: 'arqbitofficial@gmail.com',
        phone: '+91 83340 52718',
        whatsapp: '918334052718',
    };

    /* ----------------------------------------------------------------------
       1. Dynamic Copyright Year
       ---------------------------------------------------------------------- */
    const initYear = () => {
        const yearEl = document.getElementById('current-year');
        if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
        }
    };

    /* ----------------------------------------------------------------------
       2. Hero Background Video Pause / Play Toggle (WCAG 2.2.2)
       ---------------------------------------------------------------------- */
    const initHeroVideoControl = () => {
        const video = document.getElementById('hero-video');
        const toggleBtn = document.getElementById('hero-video-toggle');
        const icon = document.getElementById('hero-toggle-icon');
        const label = document.getElementById('hero-toggle-label');
        if (!video || !toggleBtn || !icon) return;

        const PAUSE_SVG =
            '<rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" />';
        const PLAY_SVG = '<polygon points="7,4 20,12 7,20" />';

        const sync = () => {
            const paused = video.paused;
            if (label) label.textContent = paused ? 'Play' : 'Pause';
            toggleBtn.setAttribute(
                'aria-label',
                paused ? 'Play background video' : 'Pause background video'
            );
            icon.innerHTML = paused ? PLAY_SVG : PAUSE_SVG;
        };

        if (prefersReducedMotion()) {
            video.pause();
        }
        sync();

        toggleBtn.addEventListener('click', () => {
            if (video.paused) {
                video.play().catch(() => { });
            } else {
                video.pause();
            }
            sync();
        });
    };

    /* ----------------------------------------------------------------------
       3. Native <dialog> Certificate Lightbox (with click-outside fallback)
       ---------------------------------------------------------------------- */
    const initCertificateDialog = () => {
        const dialog = document.getElementById('cert-dialog');
        const openBtn = document.getElementById('open-cert-btn');
        if (!dialog || !openBtn) return;

        openBtn.addEventListener('click', () => {
            if (!dialog.open) {
                dialog.showModal();
            }
        });

        if (!('closedBy' in HTMLDialogElement.prototype)) {
            const isOutside = (e) => {
                const r = dialog.getBoundingClientRect();
                return (
                    e.clientX < r.left ||
                    e.clientX > r.right ||
                    e.clientY < r.top ||
                    e.clientY > r.bottom
                );
            };
            let pressedOutside = false;
            dialog.addEventListener('pointerdown', (e) => {
                pressedOutside = isOutside(e);
            });
            dialog.addEventListener('pointerup', (e) => {
                if (pressedOutside && isOutside(e)) {
                    dialog.close();
                }
            });
        }
    };

    /* ----------------------------------------------------------------------
       4. Accessible 9-Capability Tabs (Arrow keys, Home/End, until-found)
       ---------------------------------------------------------------------- */
    const initCapabilityTabs = () => {
        const tablist = document.querySelector('.cap-tablist');
        if (!tablist) return;

        const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
        const panels = tabs
            .map((tab) => document.getElementById(tab.getAttribute('aria-controls')))
            .filter(Boolean);

        const selectTab = (targetTab, shouldFocus = false) => {
            tabs.forEach((tab, idx) => {
                const isActive = tab === targetTab;
                tab.setAttribute('aria-selected', String(isActive));
                tab.setAttribute('tabindex', isActive ? '0' : '-1');

                const panel = panels[idx];
                if (!panel) return;
                if (isActive) {
                    panel.removeAttribute('hidden');
                    panel.setAttribute('tabindex', '0');
                } else {
                    panel.hidden = 'until-found';
                    panel.removeAttribute('tabindex');
                }
            });

            if (shouldFocus) {
                targetTab.focus({ preventScroll: true });
            }

            targetTab.scrollIntoView({
                block: 'nearest',
                inline: 'nearest',
                behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            });
        };

        tabs.forEach((tab, idx) => {
            tab.addEventListener('click', () => selectTab(tab, false));

            tab.addEventListener('keydown', (e) => {
                let nextIdx = -1;
                if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
                else if (e.key === 'ArrowLeft')
                    nextIdx = (idx - 1 + tabs.length) % tabs.length;
                else if (e.key === 'Home') nextIdx = 0;
                else if (e.key === 'End') nextIdx = tabs.length - 1;

                if (nextIdx !== -1) {
                    e.preventDefault();
                    selectTab(tabs[nextIdx], true);
                }
            });
        });

        panels.forEach((panel, idx) => {
            panel.addEventListener('beforematch', () => {
                selectTab(tabs[idx], false);
            });
        });
    };

    /* ----------------------------------------------------------------------
       5. Contact Form Validation & Mailto Handler
       ---------------------------------------------------------------------- */
    const initContactForm = () => {
        const form = document.getElementById('contact-enquiry-form');
        if (!form) return;

        const phoneInput = document.getElementById('contact-phone');
        const phoneError = document.getElementById('phone-error');
        const statusEl = document.getElementById('form-status');

        const clearPhoneError = () => {
            if (!phoneInput || !phoneError) return;
            phoneInput.removeAttribute('aria-invalid');
            phoneError.hidden = true;
            phoneError.textContent = '';
        };

        if (phoneInput) {
            phoneInput.addEventListener('input', () => {
                if (phoneError && !phoneError.hidden) {
                    clearPhoneError();
                }
            });
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            clearPhoneError();
            if (statusEl) statusEl.textContent = '';

            const name = document.getElementById('contact-name').value.trim();
            const phone = phoneInput.value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const course = document.getElementById('contact-course').value;
            const message = document.getElementById('contact-message').value.trim();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            if (!/^[0-9]{10}$/.test(phone)) {
                phoneInput.setAttribute('aria-invalid', 'true');
                if (phoneError) {
                    phoneError.textContent =
                        'Please enter a valid 10-digit Indian mobile number.';
                    phoneError.hidden = false;
                }
                phoneInput.focus();
                return;
            }

            const subject = `ArQbit Enquiry — ${course}`;
            const body = [
                'ARQBIT TECHNOLOGIES PVT. LTD.',
                'NEW CONTACT ENQUIRY',
                '────────────────────────────',
                '',
                'Name:',
                name,
                '',
                'Phone:',
                phone,
                '',
                'Email:',
                email,
                '',
                'Interested Area / Program:',
                course,
                '',
                'Message:',
                message,
                '',
                '────────────────────────────',
                'Submitted via the ArQbit Technologies website.',
            ].join('\n');

            if (statusEl) {
                statusEl.textContent =
                    'Opening your email app with your prepared enquiry…';
            }

            window.location.href = `mailto:${ArqbitContactConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    };

    /* ----------------------------------------------------------------------
       Bootstrap
       ---------------------------------------------------------------------- */
    initYear();
    initHeroVideoControl();
    initCertificateDialog();
    initCapabilityTabs();
    initContactForm();
})();
