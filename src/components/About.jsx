import React from 'react';
import { DOMAINS, PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">About Me</span>
          <h2 className="section-title">
            Turning complex business workflows into intuitive interfaces
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-text card reveal">
            {PROFILE.summary.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <div className="about-meta">
              <div className="meta-item">
                <span className="meta-label">Location</span>
                <span className="meta-value">{PROFILE.location}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Current Role</span>
                <span className="meta-value">Frontend Developer @ Pacteazy</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Education</span>
                <span className="meta-value">MCA (Pursuing), Andhra University</span>
              </div>
            </div>
          </div>

          <div className="domain-grid">
            {DOMAINS.map((domain) => (
              <div className="domain-card card reveal" key={domain.title}>
                <div className="domain-icon" aria-hidden="true">
                  {domain.icon}
                </div>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
