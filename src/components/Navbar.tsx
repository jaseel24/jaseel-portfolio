import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Download, Terminal, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface NavbarProps {
  onOpenTerminal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cyber-bg/85 backdrop-blur-md border-b border-cyber-border shadow-lg shadow-black/40 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-cyber-cyan/50 rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-cyan/20 to-cyber-emerald/20 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan group-hover:border-cyber-cyan transition-colors">
              <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-bold text-slate-100 tracking-wider">
                JASEEL<span className="text-cyber-cyan">.SEC</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-tight">
                VAPT & SECURITY
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-md text-xs font-mono font-medium text-slate-300 hover:text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors focus:outline-none focus:ring-1 focus:ring-cyber-cyan/50"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="p-2 rounded-lg bg-cyber-card border border-cyber-border text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-colors flex items-center gap-1.5 text-xs font-mono"
                title="Open Interactive Security Console"
              >
                <Terminal className="w-4 h-4 text-cyber-cyan" />
                <span className="hidden lg:inline">Console</span>
              </button>
            )}

            <a
              href={portfolioData.personal.resumeUrl}
              download="Jaseel_Aboobacker_Resume.pdf"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyber-cyan to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-semibold text-xs flex items-center gap-2 shadow-md shadow-cyber-cyan/20 transition-all hover:shadow-cyber-cyan/40 focus:outline-none focus:ring-2 focus:ring-cyber-cyan"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={portfolioData.personal.resumeUrl}
              download="Jaseel_Aboobacker_Resume.pdf"
              className="p-2 rounded-lg bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40 text-xs font-mono flex items-center gap-1"
              title="Download Resume"
            >
              <Download className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-cyber-card border border-cyber-border text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyber-cyan"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cyber-card/95 backdrop-blur-xl border-b border-cyber-border px-4 pt-3 pb-6 shadow-2xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-sm font-mono text-slate-200 hover:bg-cyber-cyan/10 hover:text-cyber-cyan flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}

            <div className="pt-3 border-t border-cyber-border/60 flex flex-col gap-2">
              {onOpenTerminal && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="w-full py-2.5 rounded-lg bg-cyber-bg border border-cyber-border text-slate-300 text-xs font-mono flex items-center justify-center gap-2"
                >
                  <Terminal className="w-4 h-4 text-cyber-cyan" />
                  <span>Launch Security Console</span>
                </button>
              )}

              <a
                href={portfolioData.personal.resumeUrl}
                download="Jaseel_Aboobacker_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-lg bg-cyber-cyan text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyber-cyan/20"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
