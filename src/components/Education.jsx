import React from 'react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Education</span>
          <h2 className="section-title">Academic background</h2>
        </div>

        <div className="edu-grid">
          {EDUCATION.map((item) => (
            <div className="edu-card card reveal" key={item.degree}>
              <div className="edu-year-badge">{item.period}</div>
              <h3>{item.degree}</h3>
              <p className="edu-school">{item.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
