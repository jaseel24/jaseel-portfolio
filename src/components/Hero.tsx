import React from 'react';
import { ShieldAlert, Terminal, Download, ArrowRight, MapPin, Mail, Phone, CheckCircle2, Lock } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9Z"/>
  </svg>
);

interface HeroProps {
  onOpenTerminal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal }) => {
  const { personal, projects } = portfolioData;

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-cyan/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-cyber-emerald/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Intro & Identity */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-cyan"></span>
              </span>
              <span>OFFENSIVE SECURITY & VAPT FOCUS</span>
            </div>

            {/* Main Title & Professional Role */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                {personal.name}
              </h1>
              <div className="text-xl sm:text-2xl font-mono font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-teal-300 to-emerald-400">
                {personal.title}
              </div>
            </div>

            {/* Location & Quick Contact Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-1.5 bg-cyber-card/80 border border-cyber-border px-3 py-1.5 rounded-md">
                <MapPin className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>{personal.location}</span>
              </div>
              <a 
                href={`mailto:${personal.email}`}
                className="flex items-center gap-1.5 bg-cyber-card/80 border border-cyber-border px-3 py-1.5 rounded-md hover:border-cyber-cyan/40 hover:text-cyber-cyan transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>{personal.email}</span>
              </a>
              <a 
                href={`tel:${personal.phone}`}
                className="flex items-center gap-1.5 bg-cyber-card/80 border border-cyber-border px-3 py-1.5 rounded-md hover:border-cyber-cyan/40 hover:text-cyber-cyan transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>{personal.phone}</span>
              </a>
              <a 
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-cyber-card/80 border border-cyber-border px-3 py-1.5 rounded-md hover:border-cyber-cyan/40 hover:text-cyber-cyan transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>LinkedIn Profile</span>
              </a>
            </div>

            {/* Concise Bio */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {personal.bio}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyber-cyan to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-xl shadow-cyber-cyan/20 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyber-cyan"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>View VAPT Sandbox Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personal.resumeUrl}
                download="Jaseel_Aboobacker_Resume.pdf"
                className="px-6 py-3 rounded-xl bg-cyber-card border border-cyber-border hover:border-cyber-cyan/40 text-slate-200 hover:text-cyber-cyan font-mono text-sm flex items-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-cyber-cyan"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              {onOpenTerminal && (
                <button
                  onClick={onOpenTerminal}
                  className="px-4 py-3 rounded-xl bg-cyber-bg border border-cyber-border hover:border-cyber-cyan/50 text-slate-400 hover:text-slate-200 font-mono text-xs flex items-center gap-2 transition-colors"
                >
                  <Terminal className="w-4 h-4 text-cyber-cyan" />
                  <span>Launch Console</span>
                </button>
              )}
            </div>

            {/* Target Role Tags */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500">Target Roles:</span>
              <span className="px-2.5 py-1 rounded bg-slate-900/80 border border-slate-800 text-cyan-300">Security Analyst</span>
              <span className="px-2.5 py-1 rounded bg-slate-900/80 border border-slate-800 text-emerald-300">Junior Penetration Tester</span>
              <span className="px-2.5 py-1 rounded bg-slate-900/80 border border-slate-800 text-violet-300">VAPT Specialist</span>
            </div>

          </div>

          {/* Right Column: Terminal Visual Component */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-950 border border-cyber-border shadow-2xl overflow-hidden font-mono text-xs">
              
              {/* Terminal Title Bar */}
              <div className="bg-slate-900 px-4 py-3 border-b border-cyber-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-slate-400 text-[11px]">vulnlab_audit_console.py</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-cyber-cyan bg-cyber-cyan/10 px-2 py-0.5 rounded border border-cyber-cyan/20">
                  <Lock className="w-3 h-3" />
                  <span>OWASP WSTG v4.2</span>
                </div>
              </div>

              {/* Terminal Content */}
              <div className="p-4 space-y-3 text-slate-300 leading-relaxed overflow-x-auto">
                <div className="flex items-center gap-2 text-cyber-cyan">
                  <span className="text-emerald-400">sec@jaseel-vapt</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-slate-400">~/vulnlab</span>
                  <span>$ python3 audit_engine.py --target OWASP_TOP10</span>
                </div>

                <div className="text-slate-400 pl-2 space-y-1">
                  <p className="text-emerald-400 font-semibold">[+] Initializing VulnLab Security Sandbox Engine...</p>
                  <p>[*] Scope: 10 Web Application Vulnerabilities (VAPT)</p>
                  <p>[*] Dual-Engine Mode: <span className="text-amber-400">Vulnerable Path</span> ↔ <span className="text-emerald-400">Secure Remediated Endpoint</span></p>
                </div>

                {/* Audit Grid */}
                <div className="bg-slate-900/90 rounded-lg p-3 border border-slate-800 space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between text-slate-400 pb-1 border-b border-slate-800 text-[10px]">
                    <span>VULNERABILITY LAB</span>
                    <span>CVSS v3.1</span>
                  </div>
                  
                  {projects[0].vulnerabilities.slice(0, 4).map((vuln) => (
                    <div key={vuln.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-slate-200">
                        <CheckCircle2 className="w-3 h-3 text-cyber-cyan" />
                        <span>{vuln.name}</span>
                      </div>
                      <span className="text-amber-400 text-[10px] px-1.5 rounded bg-amber-400/10 font-bold">{vuln.cvss}</span>
                    </div>
                  ))}
                </div>

                <div className="text-slate-400 pl-2">
                  <p className="text-cyber-cyan">[+] OWASP WSTG v4.2 PoC Exploit & Remediation Report Generated.</p>
                  <p className="text-slate-500 text-[10px] mt-1">// Status: Ready for Security Analyst Evaluation</p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                  <span className="text-emerald-400">sec@jaseel-vapt</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-slate-400">~/vulnlab</span>
                  <span className="w-2 h-4 bg-cyber-cyan animate-pulse inline-block"></span>
                </div>
              </div>

              {/* Bottom Quick Feature Tag */}
              <div className="bg-slate-900/60 px-4 py-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                <span>Credential: <strong className="text-slate-200">OCSP (Pursuing)</strong></span>
                <span className="text-emerald-400 font-bold">VAPT Sandbox Ready</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
