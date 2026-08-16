import React from 'react';
import { Shield, GraduationCap, Code2, Cpu } from 'lucide-react';

export const About: React.FC = () => {
  const coreStrengths = [
    {
      icon: Shield,
      title: "Penetration Testing & VAPT",
      desc: "Hands-on experience in vulnerability assessment, OWASP Top 10 web application auditing, and ethical hacking methodology."
    },
    {
      icon: Code2,
      title: "Web Application Security",
      desc: "Deep technical insight into full-stack web architectures (Python, Django, React) enabling secure code review & dual-engine remediation analysis."
    },
    {
      icon: Cpu,
      title: "Security Tooling & Automation",
      desc: "Proficient with industry-standard offensive toolsets (Burp Suite, Nmap, Metasploit, SQLmap, Gobuster, Nikto, FFuF, Hydra)."
    },
    {
      icon: GraduationCap,
      title: "Computer Applications Background",
      desc: "Master of Computer Applications (MCA) and Bachelor of Computer Applications (BCA) degrees from Calicut University."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <Shield className="w-3.5 h-3.5" />
            <span>PROFILE SUMMARY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-teal-400">Jaseel Aboobacker</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-emerald-400 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Main About Text Box */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-card p-8 rounded-2xl border border-cyber-border space-y-6">
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p className="font-medium text-slate-100 text-lg">
                Cybersecurity graduate with a solid academic foundation in Computer Applications (BCA & MCA) and hands-on offensive security skills.
              </p>

              <p>
                Currently pursuing the <strong className="text-cyber-cyan font-semibold">Offenso Certified Security Professional (OCSP)</strong> credential at Offenso Hackers Academy. My technical focus centers around <strong className="text-white font-semibold">Vulnerability Assessment & Penetration Testing (VAPT)</strong>, ethical hacking methodologies, and OWASP Top 10 web application security.
              </p>

              <p>
                My full-stack web development experience with <strong className="text-slate-100 font-semibold">Python, Django, and React</strong> acts as a strong technical force multiplier for penetration testing. It allows me to analyze underlying application logic, understand database query structures, trace data input flows, and design effective remediation code snippets.
              </p>

              <p className="text-slate-400 text-sm italic border-l-2 border-cyber-cyan pl-4 py-1">
                "Motivated to apply technical knowledge and offensive security capabilities in an entry-level Security Analyst or Junior Penetration Tester role."
              </p>
            </div>

            {/* Quick Metrics from Resume */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-cyber-border/80">
              <div className="bg-cyber-bg/80 p-3.5 rounded-xl border border-cyber-border">
                <div className="text-cyber-cyan font-mono text-xl font-bold">MCA / BCA</div>
                <div className="text-slate-400 text-xs mt-0.5">Calicut University</div>
              </div>
              <div className="bg-cyber-bg/80 p-3.5 rounded-xl border border-cyber-border">
                <div className="text-emerald-400 font-mono text-xl font-bold">OCSP</div>
                <div className="text-slate-400 text-xs mt-0.5">Pursuing Credential</div>
              </div>
              <div className="bg-cyber-bg/80 p-3.5 rounded-xl border border-cyber-border col-span-2 sm:col-span-1">
                <div className="text-violet-400 font-mono text-xl font-bold">14+ Tools</div>
                <div className="text-slate-400 text-xs mt-0.5">Security Tooling</div>
              </div>
            </div>

          </div>

          {/* Core Competency Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {coreStrengths.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-card glass-card-hover p-5 rounded-2xl border border-cyber-border flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/20 text-cyber-cyan shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-slate-100 text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
