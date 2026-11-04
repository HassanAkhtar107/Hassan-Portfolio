"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layers, Palette, Settings, Brain } from 'lucide-react';
import { skills } from '@/data';

const iconMap = {
  code: <Code size={18} />,
  layers: <Layers size={18} />,
  palette: <Palette size={18} />,
  settings: <Settings size={18} />,
  brain: <Brain size={18} />,
};

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-sub">
            Comprehensive expertise across modern development stack with focus on scalable web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              className="panel"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="skill-head">
                <div className="skill-icon">{iconMap[skillGroup.icon]}</div>
                <h3 style={{ fontSize: '14px', fontWeight: 700 }}>{skillGroup.category}</h3>
              </div>

              <div className="tag-list">
                {skillGroup.items.map((skill, i) => (
                  <span key={i} className="badge">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
