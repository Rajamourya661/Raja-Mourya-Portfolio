'use client'

import { FiShield, FiFileText, FiArrowUpRight, FiCheckCircle } from 'react-icons/fi'
import profile from '@/data/profile.json'

const PUBS = profile.publications
const RESEARCH = profile.research

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 md:py-28 border-t border-slate-800/80 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            Credentials &amp; Research
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Industry Certifications &amp; Academic Publications
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Verified industry credentials in penetration testing and digital forensics, along with peer-reviewed research publications.
          </p>
        </div>

        {/* Research Paper Feature Banner */}
        {RESEARCH && RESEARCH.length > 0 && (
          <div className="mb-14">
            <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
              <FiFileText className="text-cyan-400" />
              Published Research
            </h3>

            {RESEARCH.map((paper) => (
              <div
                key={paper.id}
                className="bg-slate-900/80 border border-cyan-500/30 rounded-2xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 font-bold">
                      {paper.platform}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Published {paper.year}
                    </span>
                  </div>

                  <a
                    href={paper.verifyUrl || paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors"
                  >
                    <span>{paper.verifyUrl ? 'Read Paper' : 'Journal Portal'}</span>
                    <FiArrowUpRight size={14} />
                  </a>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-slate-100 mb-3">
                  {paper.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed max-w-4xl">
                  {paper.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Certifications Grid */}
        <div>
          <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
            <FiShield className="text-cyan-400" />
            Verified Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUBS.map((cert) => (
              <div
                key={cert.id}
                className="bg-slate-900/50 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 flex flex-col transition-all hover:bg-slate-900/80"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {cert.platform}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {cert.year}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-100 mb-2 flex items-start gap-2">
                  <FiCheckCircle className="text-emerald-400 shrink-0 mt-1" size={15} />
                  <span>{cert.title}</span>
                </h4>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
                  {cert.desc}
                </p>

                {(cert.verifyUrl || cert.link) && (
                  <a
                    href={cert.verifyUrl || cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 mt-auto pt-2"
                  >
                    <span>{cert.verifyUrl ? 'Verify Credential' : 'Official Program'}</span>
                    <FiArrowUpRight size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
