'use client'

import { FiShield, FiCrosshair, FiCpu, FiCheck, FiTerminal } from 'react-icons/fi'
import profile from '@/data/profile.json'

const SKILL_CATEGORIES = [
  {
    title: 'Offensive Security & VAPT',
    icon: FiCrosshair,
    skills: [
      'Web Application Penetration Testing',
      'OWASP Top 10 Vulnerabilities',
      'Active Directory Exploitation',
      'Reconnaissance & OSINT',
      'API Security Testing',
      'Privilege Escalation',
      'Network Security Audits',
    ],
  },
  {
    title: 'Digital Forensics & Incident Response',
    icon: FiShield,
    skills: [
      'Digital Evidence Acquisition',
      'Memory & Disk Forensics',
      'Malware Behavior Analysis',
      'Cyber Fraud Investigation',
      'Chain of Custody Maintenance',
      'Log Analysis & SIEM',
      'Forensic Report Writing',
    ],
  },
  {
    title: 'Security Tools & Platforms',
    icon: FiTerminal,
    skills: [
      'Burp Suite Professional',
      'Kali Linux',
      'Nmap & Wireshark',
      'Metasploit Framework',
      'Autopsy & FTK Imager',
      'BloodHound & PowerView',
      'Volatility Framework',
      'OWASP ZAP',
    ],
  },
  {
    title: 'Development & AI Security',
    icon: FiCpu,
    skills: [
      'Python Scripting',
      'FastAPI & REST APIs',
      'AI/Deepfake Detection',
      'PyTorch & Machine Learning',
      'Docker & Containerization',
      'Bash Automation',
      'Secure Code Review',
    ],
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-slate-800/80 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Practical Security, Manual Validation &amp; Real-World Defense
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            {profile.bio}
          </p>
        </div>

        {/* Skills Grid */}
        <div id="skills" className="pt-4 mb-20">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-8 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            Core Competencies &amp; Technical Arsenal
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <div
                  key={category.title}
                  className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-950/30 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                    <Icon size={20} />
                  </div>
                  <h4 className="text-base font-bold text-slate-200 mb-4">
                    {category.title}
                  </h4>
                  <ul className="space-y-2 mt-auto">
                    {category.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2 text-xs text-slate-400 leading-normal">
                        <FiCheck className="text-cyan-400 mt-0.5 shrink-0" size={13} />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* Security Philosophy */}
        {profile.philosophy && profile.philosophy.length > 0 && (
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Security Philosophy &amp; Methodology
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profile.philosophy.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden"
                >
                  <span className="absolute top-4 right-5 text-4xl font-extrabold text-slate-800/40 font-mono select-none">
                    0{idx + 1}
                  </span>
                  <h4 className="text-base font-bold text-cyan-300 mb-2 font-mono">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed relative z-10">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  )
}
