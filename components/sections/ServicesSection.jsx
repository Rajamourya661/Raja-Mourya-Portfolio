'use client'

import {
  FiShield,
  FiGlobe,
  FiSearch,
  FiServer,
  FiCpu,
  FiCheckCircle,
  FiArrowRight,
  FiMail,
  FiFileText,
  FiLock,
  FiRefreshCw,
} from 'react-icons/fi'
import profile from '@/data/profile.json'

const SERVICES = [
  {
    id: 'web-vapt',
    title: 'Web Application & API Penetration Testing',
    category: 'Offensive Security',
    icon: FiGlobe,
    desc: 'Rigorous manual and automated security auditing targeting the OWASP Top 10, business logic bypasses, broken authentication, IDOR, and API vulnerabilities before malicious actors exploit them.',
    features: [
      'OWASP Top 10 Web Vulnerability Assessment',
      'REST & GraphQL API Security Testing',
      'Business Logic & Access Control (IDOR) Flaws',
      'Authentication & JWT Token Vulnerability Review',
      'Manual Validation with Custom Proof-of-Concepts (PoC)',
    ],
    tools: ['Burp Suite Pro', 'OWASP ZAP', 'Postman', 'Python'],
  },
  {
    id: 'dfir',
    title: 'Digital Forensics & Incident Investigation',
    category: 'Defensive Security & Forensics',
    icon: FiSearch,
    desc: 'Post-intrusion analysis, malware behavioral examination, and digital evidence acquisition drawing from hands-on investigative experience with the Cyber Crime Police Station and Vadodara Cyber Cell.',
    features: [
      'Forensic Disk & Memory Evidence Acquisition',
      'Malware Behavioral Triage & Artifact Analysis',
      'Phishing, Financial Fraud & Breach Investigations',
      'Detailed Attack Timeline Reconstruction',
      'Legally Admissible & Regulatory Compliant Reporting',
    ],
    tools: ['Autopsy', 'FTK Imager', 'Volatility', 'Wireshark'],
  },
  {
    id: 'ad-security',
    title: 'Active Directory & Internal Network Audits',
    category: 'Enterprise Red Teaming',
    icon: FiServer,
    desc: 'Simulating sophisticated internal enterprise attacks to identify domain privilege escalation paths, misconfigured service accounts, Kerberoasting opportunities, and lateral movement vectors.',
    features: [
      'Active Directory Domain Privilege Escalation Audit',
      'Kerberoasting & AS-REP Roasting Simulations',
      'BloodHound Attack Path & Graph Analysis',
      'Internal Network Segmentation & Port Exposure',
      'Infrastructure Hardening & Remediation Roadmap',
    ],
    tools: ['BloodHound', 'PowerView', 'Nmap', 'Metasploit'],
  },
  {
    id: 'ai-security',
    title: 'AI Threat Defense & Security Automation',
    category: 'Emerging Tech Defense',
    icon: FiCpu,
    desc: 'Custom security tooling and threat detection pipelines leveraging machine learning for real-time deepfake detection, voice clone fraud interception, and automated reconnaissance frameworks.',
    features: [
      'Deepfake Video & Synthetic Voice Fraud Detection',
      'Custom Python Security Automation & Scrapers',
      'FastAPI Secure Microservice Architecture',
      'AI Model Prompt Injection & Input Hardening',
      'Integration into Existing Threat Intelligence Pipelines',
    ],
    tools: ['PyTorch', 'IndicBERT', 'FastAPI', 'Docker'],
  },
]

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Scoping & Rules of Engagement',
    desc: 'We define testing boundaries, authorized target domains, IP ranges, non-disclosure agreements (NDA), and off-peak execution windows.',
  },
  {
    step: '02',
    title: 'Recon & 100% Manual Validation',
    desc: 'Automated scanners provide baseline discovery, followed by deep manual validation to eliminate false positives and chain real attack paths.',
  },
  {
    step: '03',
    title: 'Dual-Audience Technical Report',
    desc: 'You receive an Executive Risk Summary for C-suite decision makers plus step-by-step reproduction code and remediation patches for developers.',
  },
  {
    step: '04',
    title: 'Complimentary Retest & Sign-Off',
    desc: 'Once your engineering team pushes patches, I perform a thorough verification retest to confirm vulnerabilities are 100% mitigated.',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 border-t border-slate-800/80 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            <FiShield size={12} />
            Security Services &amp; Consulting
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Professional VAPT &amp; Digital Forensics Offerings
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Independent, high-impact security auditing tailored for startups, web platforms, and organizations seeking rigorous vulnerability assessment with zero false positives.
          </p>
        </div>

        {/* ── Services Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {SERVICES.map((srv) => {
            const Icon = srv.icon
            return (
              <div
                key={srv.id}
                className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-950/20 group relative overflow-hidden"
              >
                {/* Header Icon + Category */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-950/70 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400 transition-all">
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-950 text-slate-300 border border-slate-800">
                    {srv.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-3 group-hover:text-cyan-300 transition-colors">
                  {srv.title}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {srv.desc}
                </p>

                {/* Features List */}
                <div className="space-y-2 mb-6 flex-grow">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                      <FiCheckCircle className="text-cyan-400 mt-0.5 shrink-0" size={13} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tools & CTA */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {srv.tools.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`mailto:${profile.email}?subject=Inquiry:%20${encodeURIComponent(srv.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors ml-auto"
                  >
                    <span>Request Audit</span>
                    <FiArrowRight size={13} />
                  </a>
                </div>

              </div>
            )
          })}
        </div>

        {/* ── The 4-Step Engagement Process ── */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 sm:p-10 mb-14">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              Methodology
            </span>
            <h3 className="text-2xl font-bold text-slate-100 mt-1">
              How a Security Engagement Works
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Clear milestones from scope definition to final sign-off, ensuring maximum security with minimal business disruption.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((p) => (
              <div key={p.step} className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 relative">
                <span className="text-2xl font-black text-cyan-500/40 font-mono mb-2 block">
                  {p.step}
                </span>
                <h4 className="text-sm font-bold text-slate-200 mb-2">
                  {p.title}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Engagement Banner CTA ── */}
        <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-950 border border-cyan-500/30 rounded-3xl p-8 text-center max-w-4xl mx-auto shadow-xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Currently Accepting New Security Engagements &amp; Audits
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mb-3">
            Need Your Web App, API, or Infrastructure Audited?
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mb-6">
            Engagements include executive risk summaries, verified Proof-of-Concept reproduction steps, remediation consultation, and a free retest upon patching.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}?subject=Security%20Audit%20Engagement%20Inquiry`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
            >
              <FiMail size={15} />
              <span>Inquire for Security Audit</span>
            </a>

            <a
              href="/assets/Raja_Mourya_Cybersecurity_Resume.pdf"
              download="Raja_Mourya_Cybersecurity_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-xs hover:bg-slate-800 transition-all"
            >
              <FiFileText size={15} />
              <span>Download CV (Credentials)</span>
            </a>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <FiLock className="text-cyan-400" />
              Strict NDA Supported
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <FiRefreshCw className="text-cyan-400" />
              1x Free Retest Included
            </span>
            <span>•</span>
            <span>Turnaround: 3–5 Business Days</span>
          </div>
        </div>

      </div>
    </section>
  )
}
