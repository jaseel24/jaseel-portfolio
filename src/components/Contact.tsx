import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Download, Lock } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9Z"/>
  </svg>
);

export const Contact: React.FC = () => {
  const { personal } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    
    const mailtoSubject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-teal-400 to-emerald-400">Jaseel Aboobacker</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl font-mono">
            Available for Security Analyst, Junior Penetration Tester, and VAPT roles. Feel free to send a message or download my resume.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-cyan to-emerald-400 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-cyber-border space-y-6">
              <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                <Lock className="w-5 h-5 text-cyber-cyan" />
                <span>Contact Channels</span>
              </h3>

              <div className="space-y-4 text-sm font-mono">
                {/* Email */}
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-cyber-bg/80 border border-cyber-border hover:border-cyber-cyan/40 transition-all hover:scale-[1.01] group"
                >
                  <div className="p-3 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">Direct Email</span>
                    <span className="text-slate-100 font-semibold group-hover:text-cyber-cyan transition-colors">
                      {personal.email}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${personal.phone}`}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-cyber-bg/80 border border-cyber-border hover:border-cyber-cyan/40 transition-all hover:scale-[1.01] group"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">Phone / WhatsApp</span>
                    <span className="text-slate-100 font-semibold group-hover:text-emerald-400 transition-colors">
                      {personal.phone}
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-cyber-bg/80 border border-cyber-border">
                  <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">Location</span>
                    <span className="text-slate-100 font-semibold">
                      {personal.location}
                    </span>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-cyber-bg/80 border border-cyber-border hover:border-cyber-cyan/40 transition-all hover:scale-[1.01] group"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:scale-110 transition-transform">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block">LinkedIn Profile</span>
                    <span className="text-slate-100 font-semibold group-hover:text-cyan-300 transition-colors">
                      linkedin.com/in/jaseel-aboobacker
                    </span>
                  </div>
                </a>
              </div>

              {/* Download Resume Block */}
              <div className="pt-4 border-t border-cyber-border/80">
                <a
                  href={personal.resumeUrl}
                  download="Jaseel_Aboobacker_Resume.pdf"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-2 shadow-lg shadow-cyber-cyan/20 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full Resume PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-cyber-border space-y-6">
              <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                <Send className="w-5 h-5 text-cyber-cyan" />
                <span>Send Direct Inquiry</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Technical Recruiter"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-cyber-border text-slate-100 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-medium">Your Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="recruiter@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-cyber-border text-slate-100 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Subject / Opportunity</label>
                  <input
                    type="text"
                    placeholder="e.g. Security Analyst Role / VAPT Discussion"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-cyber-border text-slate-100 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-medium">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Type your inquiry or invitation..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-cyber-border text-slate-100 focus:outline-none focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyber-cyan to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-sm font-mono flex items-center justify-center gap-2 shadow-xl shadow-cyber-cyan/20 transition-all hover:scale-[1.01]"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Email Message</span>
                </button>

                {submitted && (
                  <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Redirecting to email client... Thank you for connecting!</span>
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
