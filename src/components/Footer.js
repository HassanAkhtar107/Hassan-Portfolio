"use client";
import React from 'react';
import { personalInfo } from '@/data';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-copy">
        © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
