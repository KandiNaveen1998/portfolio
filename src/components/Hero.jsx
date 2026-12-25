import React from 'react';
import { PROFILE, STATS } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {PROFILE.role} &middot; {PROFILE.location}
          </div>

          <h1 className="hero-title">
            Hi, I&rsquo;m <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          <p className="hero-role">{PROFILE.headline}</p>

          <p className="hero-desc">
            Frontend Developer with <strong>{PROFILE.experienceYears} years of experience</strong>{' '}
            building responsive web applications and cross-platform mobile apps for fintech,
            showroom management, rental ERP, retail operations, and quotation automation.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Download Resume
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="GitHub profile"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
              aria-label="LinkedIn profile"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="social-chip"
              aria-label={`Email ${PROFILE.name}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Email
            </a>
          </div>
        </div>

        <aside className="hero-card reveal" aria-label="Developer snapshot">
          <div className="code-card-header">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="code-filename">developer.profile.ts</span>
          </div>
          <pre className="code-block">
            <code>
              <span className="tok-kw">const</span> <span className="tok-var">developer</span> = {'{\n'}
              {'  '}
              <span className="tok-key">name</span>: <span className="tok-str">&quot;{PROFILE.name}&quot;</span>,{'\n'}
              {'  '}
              <span className="tok-key">role</span>: <span className="tok-str">&quot;{PROFILE.role}&quot;</span>,{'\n'}
              {'  '}
              <span className="tok-key">experience</span>: <span className="tok-str">&quot;3+ years&quot;</span>,{'\n'}
              {'  '}
              <span className="tok-key">company</span>: <span className="tok-str">&quot;{PROFILE.company}&quot;</span>,{'\n'}
              {'  '}
              <span className="tok-key">coreStack</span>: [{'\n'}
              {'    '}
              <span className="tok-str">&quot;React.js&quot;</span>, <span className="tok-str">&quot;React Native&quot;</span>,{'\n'}
              {'    '}
              <span className="tok-str">&quot;TypeScript&quot;</span>, <span className="tok-str">&quot;Next.js&quot;</span>{'\n'}
              {'  '}],{'\n'}
              {'  '}
              <span className="tok-key">focus</span>: <span className="tok-str">&quot;Scalable Business Apps&quot;</span>{'\n'}
              {'};'}
            </code>
          </pre>

          <div className="stat-grid">
            {STATS.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
