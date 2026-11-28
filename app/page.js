'use client'

import Navbar from '@/components/ui/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import InteractiveTerminal from '@/components/sections/InteractiveTerminal'
import AboutSection from '@/components/sections/AboutSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import WorkExperienceSection from '@/components/sections/WorkExperienceSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import CertificationsSection from '@/components/sections/CertificationsSection'
import ContactFooterSection from '@/components/sections/ContactFooterSection'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <InteractiveTerminal />
        <AboutSection />
        <ProjectsSection />
        <WorkExperienceSection />
        <AchievementsSection />
        <CertificationsSection />
      </main>
      <ContactFooterSection />
    </div>
  )
}
