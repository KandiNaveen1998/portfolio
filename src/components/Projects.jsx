import React, { useMemo, useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const spotlight = useMemo(
    () => PROJECTS.find((p) => p.id === 'free-quotation-maker'),
    []
  );

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(filter));
  }, [filter]);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Selected Work</span>
          <h2 className="section-title">Projects &amp; case studies</h2>
          <p className="section-subtitle">
            Production business applications built at Pacteazy Software Services plus my
            independently deployed web app.
          </p>
        </div>

        {spotlight && (
          <article className="spotlight card reveal">
            <div className="spotlight-body">
              <div className="spotlight-badges">
                <span className="badge badge-live">
                  <span className="live-dot" aria-hidden="true" /> Live Independent Project
                </span>
                <span className="badge">Next.js &bull; Tailwind CSS</span>
              </div>
              <h3>{spotlight.title}</h3>
              <p>
                An independently developed and deployed quotation creation web application that
                helps businesses prepare professional quotations with dynamic pricing, discount,
                GST, additional charges, live preview, and instant PDF generation.
              </p>
              <ul className="spotlight-points">
                <li>Business &amp; customer info with dynamic product/service rows</li>
                <li>Real-time quantity, pricing, discount, GST &amp; additional charges math</li>
                <li>Live quotation preview and one-click PDF generation workflow</li>
              </ul>
              <div className="spotlight-actions">
                <a
                  href={spotlight.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Visit Live App
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onSelectProject(spotlight)}
                >
                  View Details
                </button>
              </div>
            </div>

            <div className="spotlight-preview" aria-hidden="true">
              <div className="mock-doc">
                <div className="mock-doc-head">
                  <span className="mock-title">QUOTATION</span>
                  <span className="mock-pill">GST READY</span>
                </div>
                <div className="mock-row mock-row-head">
                  <span>Item</span>
                  <span>Qty</span>
                  <span>Total</span>
                </div>
                <div className="mock-row">
                  <span>Basmati Rice (5kg)</span>
                  <span>2</span>
                  <span>₹1,000</span>
                </div>
                <div className="mock-row">
                  <span>Sunflower Oil (1L)</span>
                  <span>4</span>
                  <span>₹600</span>
                </div>
                <div className="mock-row">
                  <span>Toor Dal (1kg)</span>
                  <span>3</span>
                  <span>₹480</span>
                </div>
                <div className="mock-row">
                  <span>Detergent Powder (1kg)</span>
                  <span>2</span>
                  <span>₹320</span>
                </div>
                <div className="mock-divider" />
                <div className="mock-total-line">
                  <span>Subtotal</span>
                  <span>₹2,400</span>
                </div>
                <div className="mock-total-line">
                  <span>GST (5%)</span>
                  <span>₹120</span>
                </div>
                <div className="mock-total-line mock-grand">
                  <span>Grand Total</span>
                  <span>₹2,520</span>
                </div>
              </div>
            </div>
          </article>
        )}

        <div className="filter-bar reveal" role="tablist" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-btn${filter === item.id ? ' active' : ''}`}
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card card" key={project.id}>
              <div className="project-top">
                <span className="project-domain">{project.domain}</span>
                {project.liveUrl && <span className="badge badge-live">Live</span>}
              </div>
              <h3>{project.title}</h3>
              <div className="project-meta-row">
                <span>{project.org}</span>
                {project.roleScope && (
                  <span className="project-scope-pill">{project.roleScope}</span>
                )}
              </div>
              <p className="project-desc">{project.summary}</p>
              {project.keyContributionsPreview && (
                <ul className="project-highlights">
                  {project.keyContributionsPreview.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              )}
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span className="pill" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-footer">
                <button
                  type="button"
                  className="project-link"
                  onClick={() => onSelectProject(project)}
                >
                  View Case Study &rarr;
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Live Demo &#8599;
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
