import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle2, Lock, Terminal, FileText, Code2, AlertTriangle } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface VulnLabModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VulnLabModal: React.FC<VulnLabModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'labs' | 'report' | 'dualengine'>('overview');
  const [selectedVuln, setSelectedVuln] = useState(0);

  if (!isOpen) return null;

  const project = portfolioData.projects[0];
  const currentVuln = project.vulnerabilities[selectedVuln];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-950 border border-cyber-cyan/40 rounded-2xl shadow-2xl overflow-hidden text-slate-200 my-8">
        
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 border-b border-cyber-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-mono">
                {project.title} <span className="text-cyber-cyan text-sm font-normal">| Sandbox Specification</span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">{project.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-900/60 px-6 border-b border-cyber-border flex gap-2 overflow-x-auto text-xs font-mono">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'overview'
                ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Architecture & Specs</span>
          </button>

          <button
            onClick={() => setActiveTab('labs')}
            className={`py-3 px-4 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'labs'
                ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Vulnerability Labs ({project.vulnerabilities.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('dualengine')}
            className={`py-3 px-4 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'dualengine'
                ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Dual-Engine Remediation</span>
          </button>

          <button
            onClick={() => setActiveTab('report')}
            className={`py-3 px-4 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'report'
                ? 'border-cyber-cyan text-cyber-cyan bg-cyber-cyan/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>OWASP WSTG v4.2 Audit</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 text-sm">
              <div className="bg-slate-900 p-4 rounded-xl border border-cyber-border space-y-3">
                <h4 className="text-base font-bold text-white flex items-center gap-2 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-cyber-cyan" />
                  <span>Project Engineering Summary</span>
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono font-bold text-slate-200 text-xs tracking-wider uppercase">
                  Technical Accomplishments & Key Features
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {project.highlights.map((h, idx) => (
                    <div key={idx} className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-cyber-cyan/10 text-cyber-cyan flex items-center justify-center shrink-0 text-xs font-mono font-bold mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="text-slate-300 text-xs leading-relaxed">{h}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-2">
                <h4 className="font-mono font-bold text-slate-400 text-xs mb-2">Technologies & Security Tooling</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VULNERABILITY LABS */}
          {activeTab === 'labs' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Selector List */}
              <div className="md:col-span-4 space-y-2 border-r border-slate-800 pr-4">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                  Select Vulnerability Lab
                </span>
                {project.vulnerabilities.map((v, idx) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVuln(idx)}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-mono transition-all flex items-center justify-between ${
                      selectedVuln === idx
                        ? 'bg-cyber-cyan/15 border-cyber-cyan text-white font-bold shadow-md'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{v.id}: {v.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400 font-bold">
                      {v.cvss.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>

              {/* Right Detail Pane */}
              <div className="md:col-span-8 space-y-4">
                <div className="bg-slate-900 p-4 rounded-xl border border-cyber-border space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold">
                      {currentVuln.category}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold">
                      CVSS v3.1: {currentVuln.cvss}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white font-mono">
                    {currentVuln.name}
                  </h4>

                  <p className="text-slate-300 text-xs leading-relaxed">
                    {currentVuln.desc}
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 font-mono text-xs">
                  <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Audit PoC Vector Simulation</span>
                  </div>
                  <pre className="p-3 rounded bg-slate-900 border border-slate-800 text-slate-300 text-[11px] overflow-x-auto">
                    <code>{`GET /api/v1/lab/${currentVuln.id.toLowerCase()}?payload=sample_exploit HTTP/1.1
Host: vulnlab.local
User-Agent: BurpSuite_VAPT_Scanner
Authorization: Bearer <JWT_SESSION_FLAG>`}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DUAL-ENGINE ARCHITECTURE */}
          {activeTab === 'dualengine' && (
            <div className="space-y-4 text-xs font-mono">
              <div className="bg-slate-900 p-4 rounded-xl border border-cyber-border space-y-2">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-cyber-cyan" />
                  <span>Dual-Engine Vulnerable vs Remediated Architecture</span>
                </h4>
                <p className="text-slate-300 leading-relaxed font-sans text-xs">
                  VulnLab allows instant toggling between vulnerable code pathways and secure, remediated endpoints. Below is a structural comparison of how defensive security code remediations were implemented:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Vulnerable Pathway */}
                <div className="bg-rose-950/20 border border-rose-500/40 p-4 rounded-xl space-y-2">
                  <div className="text-rose-400 font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Vulnerable Pathway (SQLi / CMDi)</span>
                  </div>
                  <pre className="p-3 bg-slate-900 rounded border border-rose-900/60 text-rose-300 text-[11px] overflow-x-auto">
                    <code>{`# Vulnerable Query Concatenation
user_input = request.GET.get('id')
query = f"SELECT * FROM users WHERE id = {user_input}"
cursor.execute(query) # Injection Risk!`}</code>
                  </pre>
                  <p className="text-slate-400 text-[11px] font-sans">
                    Allows SQL syntax manipulation and unauthorized database extraction.
                  </p>
                </div>

                {/* Secure Pathway */}
                <div className="bg-emerald-950/20 border border-emerald-500/40 p-4 rounded-xl space-y-2">
                  <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Remediated Secure Endpoint</span>
                  </div>
                  <pre className="p-3 bg-slate-900 rounded border border-emerald-900/60 text-emerald-300 text-[11px] overflow-x-auto">
                    <code>{`# Parameterized Query & JWT RBAC
user_id = int(request.user.id)
query = "SELECT * FROM users WHERE id = %s"
cursor.execute(query, [user_id]) # Secure!`}</code>
                  </pre>
                  <p className="text-slate-400 text-[11px] font-sans">
                    Enforces parameterized execution, RBAC validation, input sanitization, and rate limiting.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: OWASP REPORT */}
          {activeTab === 'report' && (
            <div className="space-y-4 text-xs font-mono">
              <div className="bg-slate-900 p-4 rounded-xl border border-cyber-border space-y-2">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-cyber-cyan" />
                  <span>OWASP WSTG v4.2 VAPT Audit Methodology</span>
                </h4>
                <p className="text-slate-300 font-sans text-xs">
                  Industry-standard penetration testing audit report methodology incorporating CVSS v3.1 risk scoring, Proof-of-Concept HTTP traces, defense mitigations, and CTF flag capture metrics.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-center">
                  <div className="text-cyber-cyan font-bold text-lg">10 / 10</div>
                  <div className="text-slate-400 text-[10px] mt-0.5">OWASP Top 10 Labs</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-center">
                  <div className="text-amber-400 font-bold text-lg">CVSS v3.1</div>
                  <div className="text-slate-400 text-[10px] mt-0.5">Risk Rating Standard</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-center">
                  <div className="text-emerald-400 font-bold text-lg">WSTG v4.2</div>
                  <div className="text-slate-400 text-[10px] mt-0.5">Testing Framework</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-center">
                  <div className="text-violet-400 font-bold text-lg">CTF Engine</div>
                  <div className="text-slate-400 text-[10px] mt-0.5">Flag Audit Metric</div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-slate-900 px-6 py-4 border-t border-cyber-border flex items-center justify-between text-xs font-mono">
          <span className="text-slate-400">Project Source: Resume verified VAPT Sandbox</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-cyber-cyan text-slate-950 font-bold hover:bg-cyan-400 transition-colors"
          >
            Close Specification
          </button>
        </div>

      </div>
    </div>
  );
};
