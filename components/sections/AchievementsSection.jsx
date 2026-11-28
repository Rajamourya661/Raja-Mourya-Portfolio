'use client'

import Image from 'next/image'
import { FiAward, FiArrowUpRight } from 'react-icons/fi'
import profile from '@/data/profile.json'

export default function AchievementsSection() {
  if (!profile.achievements || profile.achievements.length === 0) return null

  return (
    <section id="achievements" className="py-20 md:py-28 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            Hall of Fame
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Competitive Rankings &amp; Hackathon Achievements
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            National-level hackathons, Capture The Flag (CTF) podium finishes, and global competitive cybersecurity standings.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.achievements.map((item) => (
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
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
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

              <h3 className="text-lg font-bold text-slate-100 mb-2.5 flex items-center gap-2">
                <FiAward className="text-cyan-400 shrink-0" size={18} />
                <span>{item.title}</span>
              </h3>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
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
