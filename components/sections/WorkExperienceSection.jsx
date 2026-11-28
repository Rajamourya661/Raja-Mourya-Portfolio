'use client'

import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi'
import profile from '@/data/profile.json'

const EXPS = profile.experience

export default function WorkExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-28 border-t border-slate-800/80 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            Career Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Professional Experience &amp; Industry Roles
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Real-world security audits, government law enforcement cyber crime cell engagements, and institutional systems management.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-slate-800 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
          {EXPS.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Marker */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border-2 border-cyan-500 group-hover:scale-125 group-hover:bg-cyan-500 transition-all flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:bg-slate-950" />
              </div>

              {/* Experience Card */}
              <div className="bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 md:p-8 backdrop-blur-sm transition-all">
                
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-semibold">
                      {exp.type}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                      <FiCalendar size={12} className="text-slate-500" />
                      {exp.period} – {exp.periodEnd}
                    </span>
                  </div>

                  {exp.location && (
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                      <FiMapPin size={12} />
                      {exp.location}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-1">
                  {exp.role}
                </h3>
                <h4 className="text-base font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                  <FiBriefcase size={15} />
                  {exp.company}
                </h4>

                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {exp.desc}
                </p>

                {/* Key Achievements/Bullets */}
                <div className="mb-6 space-y-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <FiCheckCircle className="text-cyan-400 mt-0.5 shrink-0" size={14} />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/80">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
