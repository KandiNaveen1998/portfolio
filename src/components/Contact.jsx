import React from 'react';
import { PROFILE } from '../data/portfolioData';

export default function Contact({ onNotify }) {
  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`Copied: ${value}`);
    } catch {
      onNotify('Unable to copy automatically — please copy manually.');
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Get In Touch</span>
          <h2 className="section-title">Let&rsquo;s build something practical and scalable</h2>
          <p className="section-subtitle">
            Open to Frontend Developer opportunities, freelance projects, and technical
            collaborations.
          </p>
        </div>

        <div className="contact-single">
          <div className="contact-info card reveal">
            <h3>Contact Details</h3>
            <p className="contact-lead">
              Feel free to reach out directly via email, phone, or LinkedIn.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <div>
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(PROFILE.email)}
                  aria-label="Copy email address"
                >
                  Copy
                </button>
              </div>

              <div className="contact-row">
                <div>
                  <span className="contact-label">Phone</span>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-value">
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(PROFILE.phone)}
                  aria-label="Copy phone number"
                >
                  Copy
                </button>
              </div>

              <div className="contact-row">
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-links">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                GitHub
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                Resume PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
