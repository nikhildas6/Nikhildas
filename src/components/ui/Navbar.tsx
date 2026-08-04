'use client';

import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems = [
    { label: 'LAB_CORE', href: '#hero' },
    { label: 'VISION', href: '#intro' },
    { label: 'JOURNEY', href: '#railway' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'TECH_WALL', href: '#tech' },
    { label: 'RESEARCH', href: '#research' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-bg-darkest/95 backdrop-blur-md border-b border-cyber-cyan/30 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Title */}
        <a
          href="#hero"
          className="flex items-center gap-3 group text-decoration-none"
        >
          <div className="relative w-9 h-9 rounded-lg bg-cyber-blue/15 border border-cyber-cyan flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            <span className="text-cyber-cyan font-mono font-extrabold text-sm">ND</span>
          </div>
          <div>
            <div className="text-white font-mono font-extrabold tracking-wider text-base sm:text-lg">
              NIKHILDAS R
            </div>
          </div>
        </a>

        {/* Quick Nav Links */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-3 text-xs font-mono font-bold">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-slate-200 hover:text-cyber-cyan transition-colors py-1.5 px-2.5 rounded-lg hover:bg-cyber-cyan/10"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
