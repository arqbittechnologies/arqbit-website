import Link from 'next/link';
import { FOOTER_LINKS, SITE_CONFIG } from '@/data/site';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-logo-plate">
            <img
              src="/assets/images/logo_arqbit-01.svg"
              alt="ArQbit Quantum AI Logo"
              className="brand-logo-img"
            />
          </span>
          <p>
            {SITE_CONFIG.companyName} • Core Division: {SITE_CONFIG.divisionName}
          </p>
          <p className="mono-code">Evidence-Led Deep-Tech R&amp;D • India</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <div className="footer-socials">
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Chat on WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.03 2a9.93 9.93 0 0 0-8.49 15.13L2 22l5.02-1.49A9.94 9.94 0 1 0 12.03 2zm5.79 14.12c-.24.68-1.4 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.59c.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.46.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.16 1.41z" />
              </svg>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="social-link"
              aria-label="Email ArQbit"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          &copy; <span id="current-year">{year}</span> {SITE_CONFIG.companyName}{' '}
          All Rights Reserved.
        </span>
        <span>Evidence, Not Hype • India</span>
      </div>
    </footer>
  );
}
