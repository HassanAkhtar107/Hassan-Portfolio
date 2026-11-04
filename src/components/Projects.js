"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data';
import ProjectDetailModal from './ProjectDetailModel';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-sub">
              A selection of projects that demonstrate my expertise in full-stack development and DevOps.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="project-media">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>

                  <p className="project-desc">{project.description}</p>

                  <div className="tag-list" style={{ marginBottom: '1.25rem' }}>
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="project-tech">{tech}</span>
                    ))}
                  </div>

                  <button className="btn-details" onClick={() => setSelectedProject(project)}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
};

export default Projects;
