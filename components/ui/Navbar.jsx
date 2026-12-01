'use client'

import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { FiDownload, FiMail } from 'react-icons/fi'
import profile from '@/data/profile.json'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'VAPT Report', href: '#sample-report' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Skills', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

function getIST() {
  return new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).toUpperCase()
}

export default function Navbar() {
  const [time, setTime] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const initialTimer = setTimeout(() => setTime(getIST()), 0)
    const id = setInterval(() => setTime(getIST()), 1000)
    return () => {
      clearTimeout(initialTimer)
      clearInterval(id)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center font-bold text-cyan-400 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">
            RM
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-wide text-slate-100 group-hover:text-cyan-400 transition-colors">
              {profile.name.full}
            </span>
            <span className="text-[11px] text-cyan-400/90 font-mono flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {profile.roles.short}
            </span>
          </div>
        </a>

        {/* Center Nav Links - Desktop (lg+) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-slate-900/60 border border-slate-800/80 rounded-full px-3 xl:px-4 py-1.5 backdrop-blur-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-slate-300 hover:text-cyan-400 px-2.5 xl:px-3 py-1.5 rounded-full hover:bg-slate-800/50 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden xl:flex items-center gap-3">
          <span className="text-[11px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800 whitespace-nowrap">
            IST {time}
          </span>

          <a
            href="/assets/Raja_Mourya_Cybersecurity_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-300 hover:bg-cyan-950/50 hover:border-cyan-400 transition-all whitespace-nowrap"
          >
            <FiDownload size={13} />
            CV
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-cyan-500 text-slate-950 hover:bg-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all whitespace-nowrap"
          >
            <FiMail size={13} />
            Email
          </a>
        </div>

        {/* Hamburger Mobile & Tablet (< lg) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-slate-300 hover:text-cyan-400 p-2 focus:outline-none cursor-pointer"
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-slate-800 px-6 py-6 flex flex-col gap-4 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-900/80"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <a
              href="/assets/Raja_Mourya_Cybersecurity_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-lg border border-cyan-500/40 text-cyan-300 bg-cyan-950/30"
            >
              <FiDownload size={14} />
              Download Resume
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-lg bg-cyan-500 text-slate-950 font-bold"
            >
              <FiMail size={14} />
              {profile.email}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
