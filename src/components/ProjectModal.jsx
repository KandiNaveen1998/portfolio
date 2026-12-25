import React, { useEffect, useState } from 'react';

export default function ProjectModal({ project, onClose }) {
  const [inches, setInches] = useState('15');

  useEffect(() => {
    if (!project) return;
    setInches('15');
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const parsedInches = parseFloat(inches);
  const hasValidValue = !Number.isNaN(parsedInches) && parsedInches > 0;
  const roundedInches = hasValidValue ? Math.ceil(parsedInches / 6) * 6 : 0;
  const feet = hasValidValue ? (roundedInches / 12).toFixed(2).replace(/\.?0+$/, '') : '';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          <div>
            <span className="badge">{project.domain}</span>
            <h3 id="modalTitle">{project.title}</h3>
            <p className="modal-org">{project.org}</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <p>{project.summary}</p>

          {project.challenge && (
            <div className="modal-callout">
              <div className="modal-section-title" style={{ marginBottom: 4 }}>
                Business Challenge
              </div>
              <p>{project.challenge}</p>
            </div>
          )}

          <div>
            <div className="modal-section-title">What I Built &amp; Key Contributions</div>
            <ul className="clean-list">
              {project.highlights.map((h, idx) => (
                <li key={idx}>{h}</li>
              ))}
            </ul>
          </div>

          {project.impact && (
            <div className="modal-callout">
              <div className="modal-section-title" style={{ marginBottom: 4 }}>
                Outcome &amp; Impact
              </div>
              <p>{project.impact}</p>
            </div>
          )}

          {project.workflow && project.workflow.length > 0 && (
            <div>
              <div className="modal-section-title">End-to-End Workflow</div>
              <div className="workflow-steps">
                {project.workflow.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="workflow-step">{step}</span>
                    {idx < project.workflow.length - 1 && (
                      <span className="workflow-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {project.hasCalcDemo && (
            <div className="calc-demo">
              <div className="modal-section-title" style={{ marginBottom: 4 }}>
                Interactive Demo: 6-Inch Rounding Logic
              </div>
              <p style={{ fontSize: '0.84rem', margin: 0 }}>
                Enter a measurement in inches to see how it rounds up to the next 6-inch increment
                and converts to feet:
              </p>
              <div className="calc-row">
                <input
                  type="number"
                  className="calc-input"
                  min="1"
                  step="0.5"
                  value={inches}
                  onChange={(e) => setInches(e.target.value)}
                  aria-label="Inches input"
                />
                <span className="calc-result">
                  {hasValidValue
                    ? `${parsedInches} in → ${roundedInches} in → ${feet} ft`
                    : 'Enter a positive value in inches'}
                </span>
              </div>
            </div>
          )}

          <div>
            <div className="modal-section-title">Tech Stack</div>
            <div className="pill-list">
              {project.tech.map((t) => (
                <span className="pill pill-accent" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {project.liveUrl && (
            <div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Visit Live Application &#8599;
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
