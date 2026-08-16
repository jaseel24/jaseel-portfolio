import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Education: React.FC = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Higher <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-teal-400 to-emerald-400">Education</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl font-mono">
            Formal computer application degrees providing strong foundations in software engineering, operating systems, and computer networks.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-emerald-400 rounded-full" />
        </div>

        {/* Education Timeline Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover p-6 sm:p-8 rounded-2xl border border-cyber-border flex flex-col sm:flex-row items-start justify-between gap-6 relative overflow-hidden"
            >
              <div className="flex items-start gap-4 z-10">
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-cyber-cyan/20 to-teal-500/10 text-cyber-cyan border border-cyber-cyan/30 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {item.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-300 font-mono text-xs">
                    <MapPin className="w-3.5 h-3.5 text-cyber-cyan" />
                    <span>{item.institution}</span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed max-w-md pt-1">
                    Focused on core computer science subjects, application design, database management systems, computer networks, and practical security concepts.
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyber-bg border border-cyber-border text-cyber-cyan text-xs font-mono font-semibold shrink-0 z-10">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.period}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
