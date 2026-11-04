"use client";
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, X, CheckCircle2, Briefcase, Layers } from 'lucide-react';

const ProjectDetailModal = ({ project, onClose }) => {
  // Lock body scroll while open, close on Escape
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      >
        <motion.div
          key="modal"
          className="modal-card hide-scrollbar"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0, scale: 0.93, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-hero">
            <img src={project.image} alt={project.title} />
            <div className="modal-hero-overlay" />
            <div className="modal-hero-text">
              <h2 className="modal-title">{project.title}</h2>
              {project.role && (
                <span className="modal-role">
                  <Briefcase size={10} /> {project.role}
                </span>
              )}
            </div>
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>

          <div className="modal-body">
            <div className="modal-block">
              <div className="modal-label" style={{ marginBottom: '0.75rem' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                About This Project
              </div>
              <p className="modal-text">{project.detailDescription}</p>
            </div>

            <div className="modal-block" style={{ marginBottom: '1.75rem' }}>
              <div className="modal-label">
                <Layers size={14} color="#a78bfa" /> Tech Stack
              </div>
              <div className="tag-list" style={{ gap: '0.45rem' }}>
                {project.technologies.map((tech, i) => (
                  <span key={i} className="modal-tech">{tech}</span>
                ))}
              </div>
            </div>

            <div className="modal-divider" />

            {project.contribution && (
              <div className="modal-block" style={{ marginBottom: '1.75rem' }}>
                <div className="modal-label modal-label-green" style={{ marginBottom: '1rem' }}>
                  <CheckCircle2 size={14} color="#34d399" /> My Contributions
                </div>
                <div className="modal-points">
                  {project.contribution.map((point, i) => (
                    <motion.div
                      key={i}
                      className="modal-point"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07 }}
                    >
                      <div className="modal-point-dot" />
                      <p>{point}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-actions">
              {project.demoLink !== '#' && (
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="modal-btn modal-btn-primary">
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
              {project.codeLink !== '#' && (
                <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="modal-btn modal-btn-ghost">
                  <Github size={14} /> Source Code
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectDetailModal;
