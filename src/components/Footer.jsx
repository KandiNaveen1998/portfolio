import React from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={link.href} className="footer-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-actions">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Resume PDF
          </a>
          <a href="#top" className="back-top">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
