"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { experience } from '@/data';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <p className="section-sub">
            A journey through my professional career in software engineering.
          </p>
        </div>

        <div className="exp-list">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              className="panel"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="exp-header">
                <div>
                  <h3 className="exp-title">{exp.title}</h3>
                  <div className="exp-company">{exp.company}</div>
                </div>
                <div className="exp-meta">
                  <div className="exp-meta-row"><Calendar size={12} /> {exp.period}</div>
                  <div className="exp-meta-row"><MapPin size={12} /> {exp.location}</div>
                </div>
              </div>

              <p className="exp-desc">{exp.description}</p>

              <div className="tag-list">
                {exp.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
