'use client';

import { FormEvent, useState } from 'react';
import { SITE_CONFIG } from '@/data/site';

export function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState('');
  const [message, setMessage] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPhoneError('');
    setStatus('');

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const trimmedPhone = phone.trim();
    if (!/^[0-9]{10}$/.test(trimmedPhone)) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const subject = `ArQbit Enquiry — ${program}`;
    const body = [
      'ARQBIT TECHNOLOGIES PVT. LTD.',
      'NEW CONTACT ENQUIRY',
      '────────────────────────────',
      '',
      'Name:',
      name.trim(),
      '',
      'Phone:',
      trimmedPhone,
      '',
      'Email:',
      email.trim(),
      '',
      'Interested Area / Program:',
      program,
      '',
      'Message:',
      message.trim(),
      '',
      '────────────────────────────',
      'Submitted via the ArQbit Technologies website.',
    ].join('\n');

    setStatus('Opening your email app with your prepared enquiry…');
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="contact-form-panel">
      <form id="contact-enquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="contact-name">Your Name</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-phone">Phone</label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              pattern="[0-9]{10}"
              inputMode="numeric"
              placeholder="10-digit number"
              autoComplete="tel-national"
              aria-describedby="phone-error"
              aria-invalid={phoneError ? 'true' : undefined}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (phoneError) setPhoneError('');
              }}
              required
            />
            <span
              className="form-error"
              id="phone-error"
              role="alert"
              hidden={!phoneError}
            >
              {phoneError}
            </span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-email">Email</label>
          <input
            type="email"
            id="contact-email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-course">Interested Area / Program</label>
          <select
            id="contact-course"
            name="program"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            required
          >
            <option value="" disabled>
              Select an option
            </option>
            <option value="R2I AICTE Industrial Training & Internship">
              R2I AICTE Industrial Training &amp; Internship
            </option>
            <option value="Quantum Computing & QML">
              Quantum Computing &amp; QML
            </option>
            <option value="Classical & Agentic AI">
              Classical &amp; Agentic AI
            </option>
            <option value="AI Chip Design">AI Chip Design</option>
            <option value="Post-Quantum Cryptography">
              Post-Quantum Cryptography
            </option>
            <option value="Robotics & Drones">Robotics &amp; Drones</option>
            <option value="Sustainable Engineering">
              Sustainable Engineering
            </option>
            <option value="ArQbit Quantum AI School (LKG-12)">
              ArQbit Quantum AI School (LKG–12)
            </option>
            <option value="Sponsored R&D Sprint / Partnership">
              Sponsored R&amp;D Sprint / Partnership
            </option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell us about your R&D challenge, internship track, or collaboration..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-dark btn-block">
          <span>Send Enquiry</span>
          <span className="btn-arrow" aria-hidden="true">
            ↗
          </span>
        </button>
        <p className="form-status" id="form-status" role="status" aria-live="polite">
          {status}
        </p>
        <p className="form-help-text">
          Your email app will open with your enquiry prepared. Please review it
          and press Send.
        </p>
      </form>
    </div>
  );
}
