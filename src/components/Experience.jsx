import React from 'react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Experience</span>
          <h2 className="section-title">Professional journey</h2>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((exp) => (
            <article className="timeline-item card reveal" key={`${exp.company}-${exp.period}`}>
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-head">
                <div>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <p className="timeline-company">{exp.company}</p>
                </div>
                <span className="timeline-date">{exp.period}</span>
              </div>
              <ul className="clean-list">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
