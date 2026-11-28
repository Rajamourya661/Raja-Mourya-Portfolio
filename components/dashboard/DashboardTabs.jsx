'use client'

import { useState, useEffect } from 'react'
import {
  FiTerminal,
  FiFolder,
  FiBriefcase,
  FiAward,
  FiShield,
  FiUser,
  FiExternalLink,
  FiDownload,
  FiMail,
  FiMapPin,
  FiCheckCircle,
} from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import Image from 'next/image'
import profile from '@/data/profile.json'
import InteractiveTerminal from '@/components/sections/InteractiveTerminal'

const TABS = [
  { id: 'terminal',     label: 'CLI Terminal',   icon: FiTerminal,  badge: 'Interactive' },
  { id: 'projects',     label: 'Projects',       icon: FiFolder,    badge: '3 Labs' },
  { id: 'experience',   label: 'Experience',     icon: FiBriefcase, badge: 'Cyber Cell' },
  { id: 'achievements', label: 'Achievements',   icon: FiAward,     badge: 'Top 1%' },
  { id: 'certs',        label: 'Certifications', icon: FiShield,    badge: '6 Verified' },
  { id: 'about',        label: 'Skills & Bio',   icon: FiUser,      badge: 'VAPT/DFIR' },
]

export default function DashboardTabs() {
  const [activeTab, setActiveTab] = useState('terminal')

  // Support direct hash navigation (e.g. #projects or #experience)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase()
      if (TABS.some((t) => t.id === hash)) {
        setActiveTab(hash)
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const setTab = (id) => {
    setActiveTab(id)
    window.location.hash = id
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* ── Dashboard Navigation Tabs ────────────────── */}
      <div className="sticky top-20 z-40 bg-slate-950/90 backdrop-blur-md p-2 rounded-2xl border border-slate-800 shadow-xl mb-8">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.35)] font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-slate-950/20 text-slate-950 font-bold'
                        : 'bg-slate-800/80 text-cyan-400/90 border border-slate-700/60'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Active Content Area ───────────────────────── */}
      <div className="min-h-[500px] transition-opacity duration-300">
        
        {/* TAB 1: TERMINAL CLI */}
        {activeTab === 'terminal' && (
          <div className="animate-in fade-in duration-200">
            <InteractiveTerminal />
          </div>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                  Security Tooling &amp; Labs
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  AI threat detection platform, automated VAPT framework, and red team Active Directory simulation.
                </p>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-500/30">
                {profile.projects.length} Repositories
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profile.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/20"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                      {proj.type}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      #{proj.id}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-100 mb-1">
                    {proj.title}
                  </h4>
                  <div className="text-xs text-slate-400 font-mono mb-3">
                    {proj.subtitle}
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed mb-6 flex-grow">
                    {proj.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-xs font-semibold transition-all border border-slate-700/80 hover:border-cyan-400"
                  >
                    <FaGithub size={14} />
                    <span>View GitHub Repo</span>
                    <FiExternalLink size={13} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: WORK EXPERIENCE */}
        {activeTab === 'experience' && (
          <div className="animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                  Career Journey &amp; Cyber Cell Roles
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Practical experience with law enforcement, institutional database administration, and freelance VAPT.
                </p>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-500/30">
                {profile.experience.length} Roles
              </span>
            </div>

            <div className="space-y-6">
              {profile.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-semibold">
                      {exp.type}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {exp.period} – {exp.periodEnd} • {exp.location}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-slate-100">
                    {exp.role}
                  </h4>
                  <div className="text-sm font-semibold text-cyan-400 mb-3">
                    {exp.company}
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {exp.desc}
                  </p>

                  <div className="space-y-1.5 mb-4">
                    {exp.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <FiCheckCircle className="text-cyan-400 mt-0.5 shrink-0" size={13} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ACHIEVEMENTS & CTFS */}
        {activeTab === 'achievements' && (
          <div className="animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                  CTF Rankings &amp; Competition Finishes
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Global penetration testing rankings, national hackathons, and podium finishes.
                </p>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-500/30">
                {profile.achievements.length} Honors
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profile.achievements.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 flex flex-col transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-semibold">
                      {item.platform}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {item.year}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-100 mb-2 flex items-center gap-2">
                    <FiAward className="text-cyan-400 shrink-0" size={17} />
                    <span>{item.title}</span>
                  </h4>

                  <p className="text-slate-400 text-xs leading-relaxed mb-4 flex-grow">
                    {item.desc}
                  </p>

                  {profile.socials.find((s) => s.label.toLowerCase() === item.platform.toLowerCase()) && (
                    <a
                      href={profile.socials.find((s) => s.label.toLowerCase() === item.platform.toLowerCase()).href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 mt-auto pt-2"
                    >
                      <span>Verify Profile</span>
                      <FiExternalLink size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CERTIFICATIONS & RESEARCH */}
        {activeTab === 'certs' && (
          <div className="animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                  Certifications &amp; Academic Research
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Verified security credentials and peer-reviewed published cryptographic research.
                </p>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-500/30">
                {profile.publications.length} Credentials
              </span>
            </div>

            {/* Research Paper */}
            {profile.research && profile.research.length > 0 && (
              <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 mb-8 relative">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 font-bold">
                    {profile.research[0].platform} Journal
                  </span>
                  <a
                    href={profile.research[0].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors"
                  >
                    <span>Read Paper</span>
                    <FiExternalLink size={12} />
                  </a>
                </div>
                <h4 className="text-lg font-bold text-slate-100 mb-2">
                  {profile.research[0].title}
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {profile.research[0].desc}
                </p>
              </div>
            )}

            {/* Certifications Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profile.publications.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-slate-900/50 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {cert.platform}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-100 mb-2 flex items-start gap-2">
                    <FiCheckCircle className="text-emerald-400 shrink-0 mt-1" size={14} />
                    <span>{cert.title}</span>
                  </h4>

                  <p className="text-slate-400 text-xs leading-relaxed mb-4 flex-grow">
                    {cert.desc}
                  </p>

                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 mt-auto pt-2"
                    >
                      <span>Verification Link</span>
                      <FiExternalLink size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SKILLS & METHODOLOGY */}
        {activeTab === 'about' && (
          <div className="animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                  Skills Arsenal &amp; Methodology
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Offensive and defensive security competencies, tools, and 4-point execution philosophy.
                </p>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-500/30">
                Methodology
              </span>
            </div>

            {/* Bio Card */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 mb-8">
              <h4 className="text-base font-bold text-slate-200 mb-2">
                Professional Overview
              </h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Philosophy 4 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profile.philosophy.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 relative overflow-hidden"
                >
                  <span className="absolute top-4 right-5 text-4xl font-extrabold text-slate-800/40 font-mono select-none">
                    0{idx + 1}
                  </span>
                  <h4 className="text-base font-bold text-cyan-300 mb-2 font-mono">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed relative z-10">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  )
}
