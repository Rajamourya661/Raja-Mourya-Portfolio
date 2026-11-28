'use client'

import Navbar from '@/components/ui/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import DashboardTabs from '@/components/dashboard/DashboardTabs'
import ContactFooterSection from '@/components/sections/ContactFooterSection'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <DashboardTabs />
      </main>
      <ContactFooterSection />
    </div>
  )
}
