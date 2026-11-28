'use client'

import Image from 'next/image'
import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiCode } from 'react-icons/fi'
import profile from '@/data/profile.json'

const PROJECTS = profile.projects

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-28 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            Featured Projects
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Security Tooling, AI Threat Defense &amp; Attack Labs
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Hands-on cybersecurity engineering projects spanning deepfake detection, automated penetration testing frameworks, and active directory attack simulations.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cyan-950/20 group"
            >
              {/* Image Banner */}
              <div className="relative w-full aspect-[16/10] bg-slate-950 overflow-hidden border-b border-slate-800">
                {proj.image ? (
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-700">
                    <FiCode size={40} />
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-mono text-cyan-300 border border-slate-800">
                  {proj.type}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs text-slate-400 font-mono mb-1.5">
                  {proj.subtitle}
                </div>
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors mb-3">
                  {proj.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 flex-grow">
                  {proj.desc}
                </p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/70 text-slate-300 border border-slate-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* GitHub CTA */}
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-xs font-semibold transition-all duration-200 border border-slate-700/80 hover:border-cyan-400"
                >
                  <FaGithub size={14} />
                  <span>View Repository &amp; Code</span>
                  <FiArrowUpRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
