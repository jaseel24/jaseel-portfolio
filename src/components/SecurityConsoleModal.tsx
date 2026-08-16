import React, { useState, useRef, useEffect } from 'react';
import { X, Terminal, CornerDownLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface SecurityConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const SecurityConsoleModal: React.FC<SecurityConsoleModalProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-emerald-400 font-bold">[+] Interactive Security Analyst CLI Console v1.0 initialized.</p>
          <p className="text-slate-400">Type <span className="text-cyber-cyan font-bold">help</span> to list available security commands.</p>
        </div>
      )
    }
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    let result: React.ReactNode;

    switch (trimmed) {
      case 'help':
        result = (
          <div className="space-y-1.5 text-slate-300">
            <p className="text-cyber-cyan font-bold">Available Commands:</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">whoami</span> - Display professional summary & identity</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">skills</span> - List cybersecurity assessment capabilities</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">tools</span> - List VAPT & security tools (Burp, Nmap, etc.)</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">projects</span> - View VulnLab Security sandbox specs</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">education</span> - Display MCA & BCA degree history</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">certs</span> - Display OCSP & technical certifications</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">contact</span> - Show email, phone & LinkedIn</p>
            <p><span className="text-amber-400 font-bold w-28 inline-block">clear</span> - Clear console output buffer</p>
          </div>
        );
        break;

      case 'whoami':
        result = (
          <div className="space-y-2 text-slate-300">
            <p className="text-white font-bold">{portfolioData.personal.name}</p>
            <p className="text-cyber-cyan font-mono">{portfolioData.personal.title}</p>
            <p className="text-xs leading-relaxed text-slate-400">{portfolioData.personal.bio}</p>
          </div>
        );
        break;

      case 'skills':
        result = (
          <div className="space-y-2">
            <p className="text-cyber-cyan font-bold">Cybersecurity & Assessment Skills:</p>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              {portfolioData.skills.cybersecurity.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        );
        break;

      case 'tools':
        result = (
          <div className="space-y-2">
            <p className="text-emerald-400 font-bold">Security & Network Tools:</p>
            <p className="text-slate-300 leading-relaxed font-mono">
              {portfolioData.skills.tools.join(' • ')}
            </p>
          </div>
        );
        break;

      case 'projects':
        result = (
          <div className="space-y-2 text-slate-300">
            <p className="text-cyber-cyan font-bold">{portfolioData.projects[0].title} - {portfolioData.projects[0].subtitle}</p>
            <p className="text-xs leading-relaxed">{portfolioData.projects[0].description}</p>
            <div className="text-[11px] text-amber-400">
              OWASP Top 10 Labs: SQLi, CMDi, IDOR, XSS, LFI, SSRF, CSRF (WSTG v4.2 & CVSS v3.1)
            </div>
          </div>
        );
        break;

      case 'education':
        result = (
          <div className="space-y-2 text-slate-300">
            {portfolioData.education.map((e, i) => (
              <div key={i} className="border-l-2 border-cyber-cyan pl-3 py-0.5">
                <p className="font-bold text-white">{e.degree}</p>
                <p className="text-slate-400">{e.institution} ({e.period})</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'certs':
      case 'certifications':
        result = (
          <div className="space-y-2 text-slate-300">
            {portfolioData.certifications.map((c, i) => (
              <div key={i} className="flex items-center justify-between bg-slate-900 p-2 rounded">
                <span className="font-bold text-white">{c.title}</span>
                <span className="text-cyber-cyan text-[11px]">{c.issuer} {c.status ? `(${c.status})` : ''}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        result = (
          <div className="space-y-1.5 text-slate-300 font-mono">
            <p>Email: <span className="text-cyber-cyan">{portfolioData.personal.email}</span></p>
            <p>Phone: <span className="text-emerald-400">{portfolioData.personal.phone}</span></p>
            <p>Location: {portfolioData.personal.location}</p>
            <p>LinkedIn: <span className="text-cyan-400">{portfolioData.personal.linkedin}</span></p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      case '':
        return;

      default:
        result = (
          <p className="text-rose-400">
            Command not recognized: '<span className="text-white">{cmdStr}</span>'. Type <span className="text-cyber-cyan font-bold">help</span> for available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmdStr, output: result }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal) return;
    handleCommand(inputVal);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-slate-950 border border-cyber-cyan/40 rounded-2xl shadow-2xl overflow-hidden text-slate-200 font-mono text-xs my-8">
        
        {/* Header */}
        <div className="bg-slate-900 px-4 py-3 border-b border-cyber-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyber-cyan" />
            <span className="font-bold text-white text-xs">sec@jaseel-vapt-console:~#</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Log */}
        <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto bg-slate-950/90">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center gap-2 text-cyber-cyan">
                <span className="text-emerald-400">sec@jaseel-vapt</span>
                <span className="text-slate-500">:</span>
                <span className="text-slate-400">~</span>
                <span>$ {item.command}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={onSubmit} className="bg-slate-900 px-4 py-3 border-t border-cyber-border flex items-center gap-2">
          <span className="text-emerald-400">sec@jaseel-vapt</span>
          <span className="text-slate-500">:</span>
          <span className="text-slate-400">~</span>
          <span className="text-cyber-cyan">$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="type 'help', 'whoami', 'skills', 'projects'..."
            className="flex-1 bg-transparent border-none text-slate-100 focus:outline-none text-xs font-mono"
          />
          <button type="submit" className="text-slate-400 hover:text-cyber-cyan">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
