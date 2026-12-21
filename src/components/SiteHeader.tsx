'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { DRAWER_LINKS, NAV_LINKS } from '@/data/site';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    setIsClosing(false);
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || !dialog.open || isClosing) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      dialog.close();
      setDrawerOpen(false);
      return;
    }
    setIsClosing(true);
    window.setTimeout(() => {
      dialog.close();
      setIsClosing(false);
      setDrawerOpen(false);
    }, 240);
  };

  const isActiveLink = (href: string) => {
    if (href.includes('#')) return false;
    if (href === '/') return pathname === '/';
    return pathname === href;
  };

  return (
    <>
      <header
        className={`site-header${scrolled ? ' scrolled' : ''}`}
        id="site-header"
      >
        <div className="page-shell">
          <div className="header-inner">
            <Link href="/" className="brand" aria-label="ArQbit Quantum AI Home">
              <img
                src="/assets/images/logo_arqbit-01.svg"
                alt="ArQbit Quantum AI"
                className="brand-logo-img"
              />
            </Link>

            <nav className="site-nav" aria-label="Primary">
              <ul className="nav-links">
                {NAV_LINKS.map((item) => {
                  const active = isActiveLink(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                      >
                        {item.label}
                        {active && (
                          <motion.span
                            layoutId="nav-active-underline"
                            className="nav-active-bar"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 34,
                            }}
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="nav-actions">
              <Link
                href="/contact"
                className="btn btn-dark btn--compact nav-desktop-cta"
              >
                <span>Contact Us</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
              <button
                type="button"
                className="menu-toggle"
                id="menu-open-btn"
                aria-expanded={drawerOpen}
                aria-controls="mobile-drawer"
                aria-label="Open navigation menu"
                onClick={openDrawer}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        className={`mobile-drawer${isClosing ? ' closing' : ''}`}
        id="mobile-drawer"
        aria-label="Site navigation"
        onCancel={(e) => {
          e.preventDefault();
          closeDrawer();
        }}
        onClose={() => setDrawerOpen(false)}
      >
        <div
          className="drawer-backdrop-hit"
          id="drawer-backdrop-hit"
          onClick={closeDrawer}
        />
        <div className="drawer-panel">
          <div>
            <div className="drawer-header">
              <span className="drawer-title">ArQbit Quantum AI</span>
              <button
                type="button"
                className="drawer-close"
                id="menu-close-btn"
                aria-label="Close navigation menu"
                onClick={closeDrawer}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile">
              <ul className="drawer-links">
                {DRAWER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActiveLink(item.href) ? 'page' : undefined}
                      onClick={closeDrawer}
                    >
                      {item.label} <span>{item.num}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="drawer-footer">
            <Link
              href="/contact"
              className="btn btn-dark btn-block"
              onClick={closeDrawer}
            >
              <span>Start a Conversation</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <p className="drawer-meta">
              ArQbit Technologies Pvt. Ltd.
              <br />
              ArQbit Quantum AI • +91 83340 52718
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
