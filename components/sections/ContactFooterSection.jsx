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
  FiSend,
  FiLock,
  FiAlertCircle,
  FiExternalLink,
} from 'react-icons/fi'
import profile from '@/data/profile.json'

const SOCIAL_ICONS = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  TryHackMe: FiTarget,
  HackTheBox: FiShield,
}

const WEB3FORMS_ACCESS_KEY = 'f42e798d-f660-4275-b00d-afca7de9f66a'

const ENGAGEMENT_TYPES = [
  'Web Application / API VAPT',
  'Digital Forensics / DFIR Investigation',
  'Active Directory / Network Audit',
  'Security Role / Internship Opportunity',
  'General Consultation',
]

export default function ContactFooterSection() {
  const year = new Date().getFullYear()

  // Copy email state & inquiry fallback copy state
  const [copied, setCopied] = useState(false)
  const [copiedInquiry, setCopiedInquiry] = useState(false)

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: ENGAGEMENT_TYPES[0],
    message: '',
    _gotcha: '', // honeypot
  })
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback for older browsers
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

  const buildFormattedInquiry = () => {
    return `Name / Organization: ${formData.name}\nReply Email: ${formData.email}\nEngagement Type: ${formData.service}\n\nDetails:\n${formData.message}`
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Security Inquiry] ${formData.service} - ${formData.name || 'Client'}`)
    const body = encodeURIComponent(buildFormattedInquiry())
    return `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const buildGmailHref = () => {
    const subject = encodeURIComponent(`[Security Inquiry] ${formData.service} - ${formData.name || 'Client'}`)
    const body = encodeURIComponent(buildFormattedInquiry())
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${body}`
  }

  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedInquiry())
      setCopiedInquiry(true)
      setTimeout(() => setCopiedInquiry(false), 2500)
    } catch {
      // ignore clipboard restriction
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData._gotcha) return // bot trap

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error')
      setErrorMsg('Please fill out your name, email, and project/inquiry details.')
      return
    }

    setStatus('submitting')
    setErrorMsg('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio Security Inquiry: ${formData.service} (${formData.name})`,
          from_name: formData.name,
          name: formData.name,
          email: formData.email,
          replyto: formData.email,
          engagement_type: formData.service,
          message: formData.message,
          botcheck: false,
        }),
      })

      const data = await response.json()
      if (response.ok && data.success) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          service: ENGAGEMENT_TYPES[0],
          message: '',
          _gotcha: '',
        })
      } else {
        throw new Error(data.message || 'Direct email relay is temporarily unavailable.')
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg(
        err?.message && !err.message.toLowerCase().includes('failed to fetch')
          ? `${err.message} Send via Gmail, Mail App, or copy your message below:`
          : 'Direct relay unavailable right now. Please send directly via Gmail, your Mail App, or copy your inquiry below:'
      )
    }
  }

  return (
    <footer id="contact" className="border-t border-slate-800/80 bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        
        {/* Main Contact Grid Container */}
        <div className="bg-gradient-to-b from-slate-900/90 to-slate-950 border border-cyan-500/30 rounded-3xl p-6 sm:p-10 lg:p-12 mb-16 shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Direct Details, Copy Email & Quick Actions (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-xs font-mono text-cyan-300 mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Let&apos;s Connect
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4 leading-tight">
                  Have a Security Assessment or Role?
                </h2>

                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                  Available for freelance Penetration Testing (VAPT), Digital Forensics (DFIR) investigations, AppSec reviews, and cybersecurity engineering roles.
                </p>
              </div>

              {/* Copyable Direct Email Card */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-3">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                  Direct Contact Channel
                </span>

                <div className="flex items-center justify-between gap-2 bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FiMail className="text-cyan-400 shrink-0" size={16} />
                    <span className="text-xs sm:text-sm font-mono text-slate-200 truncate">
                      {profile.email}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 cursor-pointer ${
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

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-xs hover:bg-slate-800 transition-all"
                  >
                    <FiExternalLink size={14} />
                    <span>Open Mail App</span>
                  </a>

                  <a
                    href="/assets/Raja_Mourya_Cybersecurity_Resume.pdf"
                    download="Raja_Mourya_Cybersecurity_Resume.pdf"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-xs hover:bg-slate-800 transition-all"
                  >
                    <FiDownload size={14} />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>

              {/* Metadata Pills */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 font-mono pt-1">
                <span className="flex items-center gap-1.5">
                  <FiMapPin className="text-cyan-400" />
                  {profile.location.based}
                </span>
                <span className="flex items-center gap-1.5">
                  <FiLock className="text-cyan-400" />
                  Strict NDA Supported
                </span>
                <span className="text-emerald-400">Response: &lt; 24h</span>
              </div>
            </div>

            {/* Right Column: Direct Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-slate-950/75 border border-slate-800/90 rounded-2xl p-6 sm:p-8">
              <div className="mb-5">
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                  Direct Inquiry Form
                </span>
                <h3 className="text-xl font-bold text-slate-100">
                  Send a Scope Request or Message
                </h3>
              </div>

              {status === 'success' ? (
                <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-6 text-center space-y-3 my-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <FiCheck size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-100">
                    Inquiry Dispatched Successfully
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out. Your message has been sent directly to <strong className="text-cyan-300">{profile.email}</strong>. I typically respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot field for bots */}
                  <input
                    type="text"
                    name="_gotcha"
                    value={formData._gotcha}
                    onChange={(e) => setFormData({ ...formData, _gotcha: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Name / Company *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g. Alex Carter · Acme Security"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500 focus:outline-none text-xs sm:text-sm text-slate-100 placeholder:text-slate-600 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300 mb-1.5">
                        Reply Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500 focus:outline-none text-xs sm:text-sm text-slate-100 placeholder:text-slate-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-mono text-slate-300 mb-1.5">
                      Engagement / Inquiry Type
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500 focus:outline-none text-xs sm:text-sm text-slate-100 transition-colors"
                    >
                      {ENGAGEMENT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-slate-900 text-slate-100">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300 mb-1.5">
                      Scope, Target URL, or Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Briefly describe your target application, timeline, NDA preference, or hiring details..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500 focus:outline-none text-xs sm:text-sm text-slate-100 placeholder:text-slate-600 transition-colors resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200 flex flex-col gap-3">
                      <div className="flex items-start gap-2">
                        <FiAlertCircle className="shrink-0 mt-0.5 text-amber-400" size={15} />
                        <span>{errorMsg}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 ml-5">
                        <a
                          href={buildGmailHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 font-semibold transition-colors"
                        >
                          <FiExternalLink size={13} />
                          <span>Send via Gmail</span>
                        </a>
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold transition-colors"
                        >
                          <FiMail size={13} />
                          <span>Open Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyInquiry}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold transition-colors cursor-pointer"
                        >
                          {copiedInquiry ? <FiCheck size={13} className="text-emerald-400" /> : <FiCopy size={13} />}
                          <span>{copiedInquiry ? 'Copied Message!' : 'Copy Message'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                      <FiLock size={12} className="text-cyan-500/70" />
                      Confidential · No spam ever
                    </span>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <FiSend size={15} />
                      <span>{status === 'submitting' ? 'Sending Inquiry...' : 'Send Security Inquiry'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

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
