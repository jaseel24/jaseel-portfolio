import React, { useState } from 'react';
import { ShieldAlert, Terminal, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { VulnLabModal } from './VulnLabModal';

export const Projects: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const project = portfolioData.projects[0];

  return (
    <section id="projects" className="py-20 relative bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>FEATURED VAPT SANDBOX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Cybersecurity & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-teal-400 to-emerald-400">VAPT Projects</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl font-mono">
            Full-stack vulnerability assessment and penetration testing sandbox engineered to demonstrate practical offensive capabilities and defensive remediations.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-emerald-400 rounded-full" />
        </div>

        {/* Flagship Project Showcase Container */}
        <div className="glass-card rounded-3xl border border-cyber-cyan/30 overflow-hidden shadow-2xl p-6 sm:p-10 space-y-8 relative">
          
          {/* Top Banner Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyber-border/80 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-cyber-cyan/20 to-teal-500/20 text-cyber-cyan border border-cyber-cyan/40">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono text-cyber-cyan font-bold tracking-wider uppercase block">
                  Flagship Cybersecurity Project
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>OWASP WSTG v4.2 Compliant</span>
              </span>
            </div>
          </div>

          {/* Project Subtitle & Description */}
          <div className="space-y-4">
            <p className="text-lg font-semibold text-slate-200 font-mono">
              {project.subtitle}
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl">
              {project.description}
            </p>
          </div>

          {/* Core Technical Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {project.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="bg-cyber-card/90 p-4 rounded-2xl border border-cyber-border flex items-start gap-3.5 hover:border-cyber-cyan/30 transition-colors"
              >
                <div className="w-6 h-6 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan flex items-center justify-center shrink-0 text-xs font-mono font-bold mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive OWASP Vulnerabilities Bar */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-200 font-bold">
                <Lock className="w-4 h-4 text-cyber-cyan" />
                <span>Implemented OWASP Top 10 Vulnerability Labs (10 Endpoints):</span>
              </span>
              <span className="text-emerald-400">CVSS v3.1 Audited</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.vulnerabilities.map((v) => (
                <div
                  key={v.id}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono flex items-center gap-2 text-slate-300 hover:border-cyber-cyan/40 hover:text-white transition-colors"
                >
                  <span className="text-cyber-cyan font-bold">{v.id}</span>
                  <span>- {v.name}</span>
                  <span className="text-[10px] px-1 rounded bg-amber-400/10 text-amber-400 font-bold">
                    {v.cvss.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer CTAs & Tech Tags */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-cyber-border/80">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-cyber-bg border border-cyber-border text-xs font-mono text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-cyan to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-2 shadow-lg shadow-cyber-cyan/20 transition-all hover:scale-[1.02]"
            >
              <Terminal className="w-4 h-4" />
              <span>Inspect Full VAPT Architecture & Audit Report</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Detail Specification Modal */}
      <VulnLabModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
};
