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
  // Guarantee website always opens at the very top on the Front Dashboard
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual'
      }
      window.scrollTo(0, 0)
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
