import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { SubpageHero } from '@/components/SubpageHero';
import { SITE_CONFIG } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact Us | ArQbit Technologies Pvt. Ltd.',
  description:
    'Contact ArQbit Technologies Pvt. Ltd. for deep-tech R&D sprints, R2I AICTE internships, and Quantum AI School enquiries.',
};

export default function ContactPage() {
  return (
    <>
      <SubpageHero
        pill="Contact"
        titlePrefix="Start a"
        titleAccent="Conversation"
        lead="Share a research challenge, prototype idea, or internship enquiry, and we will propose a scoped first sprint."
      />

      <section
        className="panel panel-white"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <div className="contact-grid reveal">
          <div className="contact-info">
            <div className="section-header-copy">
              <span className="section-pill">
                <span className="section-pill-num">09</span> — Contact
              </span>
              <h2 id="contact-heading">
                Start a <span className="accent-purple">Conversation</span>
              </h2>
              <p>
                Share a problem, a prototype idea, or a talent/internship need,
                and we will propose a scoped first sprint.
              </p>
            </div>

            <div className="contact-block">
              <h4>Founder &amp; R&amp;D Contact</h4>
              <p>
                <strong>Arun Manna</strong> — Founder &amp; R&amp;D Scientist
              </p>
            </div>

            <div className="contact-block">
              <h4>Phone / WhatsApp</h4>
              <a
                href={`tel:+${SITE_CONFIG.whatsapp}`}
                id="contact-phone-link"
                className="contact-primary-link"
              >
                {SITE_CONFIG.phone}
              </a>
              <div>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                  id="contact-whatsapp-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-sublink contact-sublink--accent"
                >
                  Chat on WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="contact-block">
              <h4>Email</h4>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                id="contact-email-link"
                className="contact-primary-link"
              >
                {SITE_CONFIG.email}
              </a>
              {SITE_CONFIG.secondaryEmails.map((email) => (
                <div key={email}>
                  <a href={`mailto:${email}`} className="contact-sublink">
                    {email}
                  </a>
                </div>
              ))}
            </div>

            <div className="contact-block">
              <h4>Offices</h4>
              <p>
                <strong>R&amp;D Contact Office:</strong> {SITE_CONFIG.rdOffice}
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
