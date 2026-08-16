export interface VulnerabilityLab {
  id: string;
  name: string;
  category: string;
  cvss: string;
  desc: string;
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  vulnerabilities: VulnerabilityLab[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  status?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    resumeUrl: string;
    bio: string;
  };
  skills: {
    cybersecurity: string[];
    tools: string[];
    programming: string[];
    networking: string[];
  };
  projects: Project[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "JASEEL ABOOBACKER",
    title: "Security Analyst | Junior Penetration Tester",
    location: "Kozhikode, Kerala, India",
    phone: "+91 9061600710",
    email: "jaseeljas24@gmail.com",
    linkedin: "https://linkedin.com/in/jaseel-aboobacker",
    resumeUrl: "/Jaseel_Aboobacker_Resume.pdf",
    bio: "Cybersecurity graduate with a BCA and MCA background, currently pursuing the Offenso Certified Security Professional (OCSP) credential. Possesses a solid foundation in ethical hacking, networking principles, and vulnerability assessment with hands-on experience in penetration testing, OWASP Top 10 web application security, and security tooling. Motivated to apply technical knowledge and offensive security capabilities in an entry-level Security Analyst or Junior Penetration Tester role."
  },
  skills: {
    cybersecurity: [
      "Penetration Testing",
      "Vulnerability Assessment (VAPT)",
      "Web Application Security",
      "Network Security",
      "Threat Detection",
      "Ethical Hacking"
    ],
    tools: [
      "Burp Suite",
      "Nmap",
      "Metasploit",
      "SQLmap",
      "Gobuster",
      "Nikto",
      "WPScan",
      "FFuF",
      "Hydra",
      "John the Ripper",
      "Hashcat",
      "theHarvester",
      "Netdiscover",
      "Arp-scan"
    ],
    programming: [
      "Python",
      "Django",
      "React",
      "Computer Applications"
    ],
    networking: [
      "TCP/IP Networking",
      "Network Protocols",
      "IoT / Hardware"
    ]
  },
  projects: [
    {
      title: "VulnLab Security",
      subtitle: "Interactive VAPT Sandbox & Security Testing Suite",
      description: "Full-stack security testing environment designed for vulnerability assessment, penetration testing (VAPT), OWASP WSTG v4.2 auditing, and dual-engine vulnerability remediation analysis.",
      highlights: [
        "Engineered a full-stack security testing sandbox implementing 10 OWASP Top 10 vulnerabilities (SQL Injection, Command Injection, IDOR, XSS, LFI, SSRF, CSRF) for practical vulnerability assessment and penetration testing (VAPT).",
        "Architected a dual-engine architecture enabling instant toggling between vulnerable code pathways and secure, remediated endpoints incorporating parameterized queries, input sanitization, RBAC, JWT validation, and rate limiting.",
        "Authored an industry-standard VAPT audit report adhering to OWASP WSTG v4.2 guidelines, complete with CVSS v3.1 risk scoring, HTTP request/response Proof-of-Concept (PoC) exploits, and defense mitigation code snippets.",
        "Integrated a CTF Flag capture engine to systematically audit endpoints, extract flags, and track real-time security metrics."
      ],
      vulnerabilities: [
        { id: "SQLi", name: "SQL Injection", category: "A03:2021-Injection", cvss: "9.8 CRITICAL", desc: "Raw SQL query manipulation vs. PDO/ORM parameterized statements." },
        { id: "CMDi", name: "Command Injection", category: "A03:2021-Injection", cvss: "9.8 CRITICAL", desc: "Arbitrary shell invocation vs. sanitized execution whitelist." },
        { id: "IDOR", name: "Insecure Direct Object Reference", category: "A01:2021-Broken Access Control", cvss: "8.6 HIGH", desc: "Unchecked resource ID manipulation vs. session RBAC enforcement." },
        { id: "XSS", name: "Cross-Site Scripting", category: "A03:2021-Injection", cvss: "7.2 HIGH", desc: "Reflected & Stored payload execution vs. contextual HTML escaping & CSP." },
        { id: "LFI", name: "Local File Inclusion", category: "A01:2021-Broken Access Control", cvss: "7.5 HIGH", desc: "Path traversal directory escape vs. canonical path validation." },
        { id: "SSRF", name: "Server-Side Request Forgery", category: "A10:2021-SSRF", cvss: "8.6 HIGH", desc: "Internal service metadata probing vs. destination URL restrictions." },
        { id: "CSRF", name: "Cross-Site Request Forgery", category: "A01:2021-Broken Access Control", cvss: "6.5 MEDIUM", desc: "State-changing request forgery vs. anti-CSRF token & SameSite cookie rules." }
      ],
      tags: ["VAPT", "OWASP Top 10", "WSTG v4.2", "Python", "Django", "React", "Burp Suite", "CVSS v3.1", "CTF Engine"]
    }
  ],
  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Calicut University, Kerala",
      period: "2023 – 2025"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Calicut University, Kerala",
      period: "2019 – 2022"
    }
  ],
  certifications: [
    {
      title: "Offenso Certified Security Professional (OCSP)",
      issuer: "Offenso Hackers Academy",
      status: "Currently Pursuing"
    },
    {
      title: "Python Django Full Stack Development",
      issuer: "Professional Certification"
    },
    {
      title: "React - Complete Developer Course with Hands-On Projects",
      issuer: "Udemy"
    }
  ]
};
