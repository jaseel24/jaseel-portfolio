import React from 'react';
import { Award, CheckCircle2, Clock } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Certifications: React.FC = () => {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="py-20 relative bg-slate-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS & TRAINING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Certifications & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-teal-400 to-emerald-400">Training</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl font-mono">
            Professional certifications and technical training programs validating cybersecurity skills and full-stack development.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-emerald-400 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => {
            const isPursuing = cert.status?.includes('Pursuing');
            return (
              <div
                key={idx}
                className={`glass-card glass-card-hover p-6 rounded-2xl border flex flex-col justify-between space-y-6 relative ${
                  isPursuing ? 'border-cyber-cyan/50 shadow-lg shadow-cyber-cyan/10' : 'border-cyber-border'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl border ${
                      isPursuing 
                        ? 'bg-cyber-cyan/20 border-cyber-cyan/40 text-cyber-cyan' 
                        : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    }`}>
                      <Award className="w-6 h-6" />
                    </div>

                    {isPursuing ? (
                      <span className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[11px] font-mono font-bold flex items-center gap-1.5">
                        <Clock className="w-3 h-3 animate-pulse" />
                        <span>Currently Pursuing</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Completed</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Category: {idx === 0 ? 'Cybersecurity' : 'Full Stack Dev'}</span>
                  <span className={isPursuing ? 'text-cyber-cyan font-bold' : 'text-slate-300'}>
                    {isPursuing ? 'Active Training' : 'Verified'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
