import React from 'react';
import { Shield, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Footer: React.FC = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-cyber-border py-12 relative text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-slate-800/80">
          
          {/* Logo & Identity */}
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyber-cyan/20 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-sm tracking-wider">
                {personal.name}
              </span>
            </div>
            <p className="text-slate-400 text-xs font-sans">
              {personal.title} | VAPT & Web Application Security Specialist
            </p>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-5 flex flex-wrap gap-4 text-xs">
            <a href="#about" className="hover:text-cyber-cyan transition-colors">About</a>
            <a href="#skills" className="hover:text-cyber-cyan transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyber-cyan transition-colors">Projects</a>
            <a href="#education" className="hover:text-cyber-cyan transition-colors">Education</a>
            <a href="#certifications" className="hover:text-cyber-cyan transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-cyber-cyan transition-colors">Contact</a>
          </div>

          {/* Scroll Top Action */}
          <div className="md:col-span-2 flex justify-start md:justify-end">
            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-colors flex items-center gap-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-[11px]">TOP</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} {personal.name}. Built with React, TypeScript & Tailwind CSS.</p>
          <div className="flex items-center gap-4">
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors">
              LinkedIn Profile
            </a>
            <a href={`mailto:${personal.email}`} className="hover:text-cyber-cyan transition-colors">
              Email
            </a>
            <a href={personal.resumeUrl} download="Jaseel_Aboobacker_Resume.pdf" className="text-cyber-cyan hover:underline">
              Download Resume PDF
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
