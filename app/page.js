'use client'

import { useEffect } from 'react'
import Navbar from '@/components/ui/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import ServicesSection from '@/components/sections/ServicesSection'
import SampleReportSection from '@/components/sections/SampleReportSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import WorkExperienceSection from '@/components/sections/WorkExperienceSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import AboutSection from '@/components/sections/AboutSection'
import FAQSection from '@/components/sections/FAQSection'
import ContactFooterSection from '@/components/sections/ContactFooterSection'

export default function Home() {
  // Guarantee website always opens at the very top on the Front Dashboard & print DevTools Easter Egg
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual'
      }
      window.scrollTo(0, 0)

      // DevTools Recruiter & Security Researcher Easter Egg (F12)
      const asciiBanner = `
  ____       _         __  __                             
 |  _ \\ __ _| | __ _  |  \\/  | ___  _   _ _ __ _   _  __ _ 
 | |_) / _\` | |/ _\` | | |\\/| |/ _ \\| | | | '__| | | |/ _\` |
 |  _ < (_| | | (_| | | |  | | (_) | |_| | |  | |_| | (_| |
 |_| \\_\\__,_|_|\\__,_| |_|  |_|\\___/ \\__,_|_|   \\__, |\\__,_|
                                               |___/       `

      console.log(
        `%c${asciiBanner}`,
        'color: #06b6d4; font-family: monospace; font-weight: bold; font-size: 11px;'
      )
      console.log(
        '%c[+] SYSTEM:%c AUTHORIZED SECURITY OPERATIONS DESK // ZERO CLIENT VULNERABILITIES',
        'color: #10b981; font-weight: bold; font-family: monospace;',
        'color: #38bdf8; font-family: monospace;'
      )
      console.log(
        '%c[+] ASSESSOR:%c Raja Babulal Mourya · Lead Cybersecurity & DFIR Consultant',
        'color: #10b981; font-weight: bold; font-family: monospace;',
        'color: #f1f5f9; font-family: monospace;'
      )
      console.log(
        '%c[+] VERIFIED:%c TryHackMe Top 1% Global (@blackbox273) · Vadodara & Thane Cyber Cell Alum',
        'color: #10b981; font-weight: bold; font-family: monospace;',
        'color: #f1f5f9; font-family: monospace;'
      )
      console.log(
        '%c[+] CAPABILITIES:%c Web VAPT (OWASP Top 10) · Network Recon · Digital Forensics · Active Directory',
        'color: #10b981; font-weight: bold; font-family: monospace;',
        'color: #f1f5f9; font-family: monospace;'
      )
      console.log(
        '%c[+] HIRING / ENGAGEMENT INQUIRIES:%c\n    ✉️ Direct Email: rajamourya915@gmail.com\n    🌐 Deliverables & PoCs: https://rajamourya.vercel.app/#sample-report',
        'color: #38bdf8; font-weight: bold; font-family: monospace;',
        'color: #94a3b8; font-family: monospace;'
      )
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <ServicesSection />
        <SampleReportSection />
        <ProjectsSection />
        <WorkExperienceSection />
        <AchievementsSection />
        <CertificationsSection />
        <AboutSection />
        <FAQSection />
      </main>
      <ContactFooterSection />
    </div>
  )
}
