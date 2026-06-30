import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-outline-variant/30 py-16 mt-section-gap">
      <div className="max-w-container-max mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-4">
          <Link to="/" className="font-headline-sm text-headline-sm text-primary font-bold tracking-tighter hover:opacity-90">
            CORE TECH
          </Link>
          <p className="text-on-surface-variant max-w-sm font-label-sm opacity-60">
            Engineering the future of modular hardware. Designed for longevity,
            performance, and the professional ecosystem.
          </p>
        </div>

      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop mt-16 pt-8 border-t border-outline-variant/30">
        <p className="font-label-sm text-label-sm text-on-surface-variant opacity-80 uppercase tracking-widest">
          © 2026 CORE TECH ECOSYSTEM. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
