'use client'

import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight, FiTarget, FiShield, FiDownload, FiMail, FiMapPin, FiAward, FiCheckCircle, FiFileText } from 'react-icons/fi'
import profile from '@/data/profile.json'

const SOCIAL_ICON_MAP = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  TryHackMe: FiTarget,
  HackTheBox: FiShield,
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background Cyber Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-6 shadow-lg shadow-cyan-950/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE SECURITY DASHBOARD · VAPT &amp; DFIR CONSULTANT</span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1 text-slate-300">
            <FiMapPin size={12} className="text-cyan-400" />
            {profile.location.based}
          </span>
        </div>

        {/* Small Intro */}
        <p className="text-slate-400 text-sm md:text-base font-mono mb-3 tracking-wide">
          HELLO, I AM
        </p>

        {/* Main Name */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-100 tracking-tight leading-[1.1] mb-5">
          {profile.name.first} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">{profile.name.last}</span>
        </h1>

        {/* Role Subhead */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300 mb-6 max-w-3xl">
          {profile.roles.detailed}
        </h2>

        {/* Bio summary */}
        <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-3xl mb-10 text-center">
          Specializing in Vulnerability Assessment and Penetration Testing (VAPT), Digital Forensics (DFIR), and Web Application Security. Experienced in practical engagements with the Cyber Crime Police Station and Vadodara Cyber Cell, focused on chaining real-world attack vectors and providing validated PoCs.
        </p>

        {/* Primary CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href="#sample-report"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all"
          >
            <FiFileText size={16} />
            Sample VAPT Report
          </a>

          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm hover:bg-slate-800 transition-all shadow-md"
          >
            View Projects &amp; Labs
            <FiArrowUpRight size={15} />
          </a>

          <a
            href="/assets/Raja_Mourya_Cybersecurity_Resume.pdf"
            download="Raja_Mourya_Cybersecurity_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm hover:bg-slate-800 transition-all shadow-md"
          >
            <FiDownload size={15} />
            Download Resume (CV)
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-slate-300 hover:text-cyan-400 font-semibold text-sm transition-colors border border-slate-800 hover:border-slate-700 bg-slate-950/60"
          >
            <FiMail size={15} />
            Contact
          </a>
        </div>

        {/* Social Profiles Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          {profile.socials.map((social) => {
            const Icon = SOCIAL_ICON_MAP[social.label]
            if (!Icon) return null
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-800/90 text-slate-300 hover:text-cyan-400 transition-all text-xs font-mono"
              >
                <Icon size={15} />
                <span>{social.label}</span>
              </a>
            )
          })}
        </div>

        {/* Key Metrics / Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-center backdrop-blur-sm hover:border-cyan-500/30 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 mb-1">Top 1%</div>
            <div className="text-xs text-slate-400 font-mono">TryHackMe Global</div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-center backdrop-blur-sm hover:border-cyan-500/30 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 mb-1">Top 3%</div>
            <div className="text-xs text-slate-400 font-mono">HackTheBox Global</div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-center backdrop-blur-sm hover:border-cyan-500/30 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mb-1">Finalist</div>
            <div className="text-xs text-slate-400 font-mono">India Innovates 2026</div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-center backdrop-blur-sm hover:border-cyan-500/30 transition-all">
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 mb-1">Cyber Cell</div>
            <div className="text-xs text-slate-400 font-mono">Gov &amp; Law Enforcement</div>
          </div>
        </div>

      </div>
    </section>
  )
}
