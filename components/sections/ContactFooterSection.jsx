'use client'

import { useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import {
  FiMail,
  FiMapPin,
  FiTarget,
  FiShield,
  FiDownload,
  FiArrowUp,
  FiCopy,
  FiCheck,
  FiLock,
  FiExternalLink,
} from 'react-icons/fi'
import profile from '@/data/profile.json'

const SOCIAL_ICONS = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  TryHackMe: FiTarget,
  HackTheBox: FiShield,
}

export default function ContactFooterSection() {
  const year = new Date().getFullYear()
  const [copied, setCopied] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = profile.email
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`

  return (
    <footer id="contact" className="border-t border-slate-800/80 bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        
        {/* Contact CTA Card */}
        <div className="bg-gradient-to-b from-slate-900/90 to-slate-950 border border-cyan-500/30 rounded-3xl p-8 md:p-14 mb-16 text-center max-w-4xl mx-auto shadow-2xl relative">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-xs font-mono text-cyan-300 mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Let&apos;s Connect
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-100 tracking-tight mb-4">
            Have a Security Assessment or Role?
          </h2>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-8">
            Available for Penetration Testing (VAPT), Digital Forensics (DFIR) investigations, AppSec reviews, and cybersecurity engineering roles.
          </p>

          {/* Copyable Email Box */}
          <div className="max-w-md mx-auto mb-6 flex items-center justify-between gap-2 bg-slate-950/90 border border-slate-800 rounded-2xl px-4 py-3 shadow-inner">
            <div className="flex items-center gap-2.5 min-w-0">
              <FiMail className="text-cyan-400 shrink-0" size={17} />
              <span className="text-xs sm:text-sm font-mono text-slate-200 truncate">
                {profile.email}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30'
              }`}
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <FiCheck size={13} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <FiCopy size={13} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all"
            >
              <FiExternalLink size={16} />
              <span>Send via Gmail</span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm hover:bg-slate-800 transition-all"
            >
              <FiMail size={16} />
              <span>Open Mail App</span>
            </a>

            <a
              href="/assets/Raja_Mourya_Cybersecurity_Resume.pdf"
              download="Raja_Mourya_Cybersecurity_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm hover:bg-slate-800 transition-all"
            >
              <FiDownload size={16} />
              <span>Download CV</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <FiMapPin className="text-cyan-400" />
              {profile.location.based}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <FiLock className="text-cyan-400" />
              Strict NDA Supported
            </span>
            <span>•</span>
            <span className="text-emerald-400">Response: &lt; 24h</span>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <span className="text-base font-bold text-slate-200">
              {profile.name.full}
            </span>
            <span className="text-xs text-slate-500 font-mono">
              © {year} Raja Mourya. All rights reserved.
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {profile.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label]
              if (!Icon) return null
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all"
                  aria-label={s.label}
                  title={s.label}
                >
                  <Icon size={16} />
                </a>
              )
            })}

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all ml-2 cursor-pointer"
              aria-label="Scroll to top"
              title="Back to top"
            >
              <FiArrowUp size={16} />
            </button>
          </div>

        </div>

      </div>
    </footer>
  )
}
