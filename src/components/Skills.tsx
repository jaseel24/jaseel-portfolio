import React from 'react';
import { Shield, Wrench, Code, Network, Terminal, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Skills: React.FC = () => {
  const { skills } = portfolioData;

  const categories = [
    {
      id: 'cybersecurity',
      title: 'Cybersecurity & Assessment',
      icon: Shield,
      color: 'from-cyan-500/20 to-teal-500/10',
      borderColor: 'border-cyber-cyan/30',
      badgeColor: 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30',
      items: skills.cybersecurity
    },
    {
      id: 'tools',
      title: 'Security & Network Tools',
      icon: Wrench,
      color: 'from-emerald-500/20 to-teal-500/10',
      borderColor: 'border-emerald-500/30',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      items: skills.tools
    },
    {
      id: 'programming',
      title: 'Programming & Web Tech',
      icon: Code,
      color: 'from-violet-500/20 to-purple-500/10',
      borderColor: 'border-violet-500/30',
      badgeColor: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
      items: skills.programming
    },
    {
      id: 'networking',
      title: 'Networking & Hardware',
      icon: Network,
      color: 'from-amber-500/20 to-yellow-500/10',
      borderColor: 'border-amber-500/30',
      badgeColor: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      items: skills.networking
    }
  ];

  return (
    <section id="skills" className="py-20 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Technical & Offensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-teal-400 to-emerald-400">Skills</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl font-mono">
            Verified technical skillsets extracted directly from hands-on penetration testing experience and academic curriculum.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-emerald-400 rounded-full" />
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className={`glass-card glass-card-hover p-6 rounded-2xl border ${cat.borderColor} flex flex-col justify-between space-y-6 relative overflow-hidden`}
              >
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${cat.color} rounded-full blur-3xl pointer-events-none`} />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl bg-slate-900 border ${cat.borderColor} text-slate-100 shadow-inner`}>
                      <Icon className="w-6 h-6 text-cyber-cyan" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-wide">
                        {cat.title}
                      </h3>
                      <span className="text-slate-500 text-xs font-mono">
                        {cat.items.length} Verified Entries
                      </span>
                    </div>
                  </div>

                  {/* Badges Container */}
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {cat.items.map((skill, idx) => (
                      <div
                        key={idx}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-medium flex items-center gap-1.5 transition-all hover:scale-105 ${cat.badgeColor}`}
                      >
                        <CheckCircle className="w-3 h-3 opacity-70" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 relative z-10">
                  <span>Source: Resume Verification</span>
                  <span className="text-cyber-cyan font-semibold">Active Proficiency</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
