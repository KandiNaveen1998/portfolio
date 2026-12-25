import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">Technical Skills</span>
          <h2 className="section-title">Tools &amp; technologies I work with</h2>
          <p className="section-subtitle">
            Focused on the React ecosystem, strongly typed UI architecture, and production business
            tooling.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-card card reveal" key={group.title}>
              <h3>{group.title}</h3>
              <div className="pill-list">
                {group.items.map((item) => (
                  <span
                    className={`pill${group.accent ? ' pill-accent' : ''}`}
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
