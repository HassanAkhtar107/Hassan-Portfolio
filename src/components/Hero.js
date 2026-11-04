"use client";
import { motion } from 'framer-motion';
import { Download, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '@/data';

const Hero = () => {
  const socials = [
    { icon: <Github size={20} />, href: personalInfo.github, label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: personalInfo.linkedin, label: 'LinkedIn' },
  ];

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="hero-title">I'm {personalInfo.title}</p>
          <p className="hero-desc">{personalInfo.description}</p>
          <p className="hero-desc hero-desc-last">{personalInfo.description1}</p>

          <div className="hero-actions">
            <a href={personalInfo.resumeUrl} className="btn btn-primary" download="Muhammad_Hassan_Akhtar_CV.pdf">
              <Download size={18} />
              Download Resume
            </a>
            <a href="#projects" className="btn btn-outline">
              View My Work
            </a>
          </div>

          <div className="hero-socials">
            {socials.map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="social-link"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="hero-photo">
            <img src="/images/Profile.jpg" alt={personalInfo.name} />
          </div>
        </motion.div>
      </div>

      <div className="container hero-stats">
        {personalInfo.stats.map((stat, i) => (
          <div key={i} className="stat">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
