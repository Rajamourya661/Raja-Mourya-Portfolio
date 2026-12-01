'use client'

import Image from 'next/image'
import { FiAward, FiArrowUpRight, FiTarget, FiZap, FiCheckCircle, FiShield } from 'react-icons/fi'
import profile from '@/data/profile.json'

export default function AchievementsSection() {
  if (!profile.achievements || profile.achievements.length === 0) return null

  // Other achievements excluding the dedicated THM spotlight
  const otherAchievements = profile.achievements.slice(1)

  return (
    <section id="achievements" className="py-20 md:py-28 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            Hall of Fame &amp; Rankings
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Competitive Cybersecurity Rankings &amp; CTF Honors
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Verified global rankings on TryHackMe, competitive Capture The Flag (CTF) podium finishes, and national hackathon achievements.
          </p>
        </div>

        {/* ── Featured TryHackMe Verified Showcase Card ── */}
        <div className="bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-cyan-950/30 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 md:p-10 mb-14 shadow-2xl relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
            
            {/* Left: Info & Verified Stats */}
            <div className="flex-1">
              
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 text-red-400 border border-red-500/40 text-xs font-mono font-bold">
                  <FiTarget size={13} />
                  TryHackMe Verified
                </span>
                <span className="text-xs font-mono text-slate-400">
                  @blackbox273 • Member since Oct 2022 • India
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-mono font-medium">
                  <FiCheckCircle size={13} />
                  Verified Profile
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mb-2">
                Top 1% Globally on TryHackMe
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed max-w-2xl mb-6">
                Active hands-on red team and defensive security researcher. Demonstrated persistent offensive tradecraft across web application security, active directory penetration testing, and digital forensics.
              </p>

              {/* 4 Real Metric Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-center">
                  <div className="text-xl sm:text-2xl font-black text-cyan-400">Top 1%</div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">Global Ranking</div>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-center">
                  <div className="text-xl sm:text-2xl font-black text-amber-400">90 / 100</div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">Capability Score</div>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-center">
                  <div className="text-xl sm:text-2xl font-black text-yellow-400">Gold</div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">Highest League</div>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 text-center">
                  <div className="text-xl sm:text-2xl font-black text-emerald-400">42 Days</div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">Highest Streak</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://tryhackme.com/p/blackbox273"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
                >
                  <span>Verify Profile on TryHackMe</span>
                  <FiArrowUpRight size={14} />
                </a>

                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <FiZap className="text-emerald-400" />
                  1,920+ Events Solved in Last Year
                </span>
              </div>

            </div>

            {/* Right: Live Dynamic THM Badge */}
            <div className="shrink-0 w-full lg:w-auto flex flex-col items-center justify-center pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-800/80 lg:pl-8">
              <span className="text-[11px] font-mono text-slate-400 mb-2.5 uppercase tracking-wider">
                Official Live Dynamic Badge
              </span>
              <a
                href="https://tryhackme.com/p/blackbox273"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:scale-105 transition-transform duration-300 shadow-xl rounded-lg overflow-hidden border border-slate-800 hover:border-cyan-500/50"
              >
                {/* TryHackMe officially hosts dynamic badges for user profiles on S3 */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://tryhackme-badges.s3.amazonaws.com/blackbox273.png"
                  alt="TryHackMe blackbox273 badge"
                  className="max-w-[320px] w-full h-auto"
                  loading="lazy"
                />
              </a>
              <span className="text-[10px] font-mono text-slate-500 mt-2">
                Auto-synced with TryHackMe servers
              </span>
            </div>

          </div>

        </div>

        {/* ── Other CTF & Hackathon Achievements Grid ── */}
        <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
          <FiAward className="text-cyan-400" />
          CTF Podium Finishes &amp; Hackathon Honors
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherAchievements.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 rounded-2xl overflow-hidden p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-950/20"
            >
              {item.image && (
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-5 bg-slate-950 border border-slate-800">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-center"
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
              )}

              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-semibold">
                  {item.platform}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {item.year}
                </span>
              </div>

              <h4 className="text-base font-bold text-slate-100 mb-2 flex items-center gap-2">
                <FiAward className="text-cyan-400 shrink-0" size={16} />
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
                  <FiArrowUpRight size={13} />
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
