'use client'

import { useState } from 'react'
import {
  FiFileText,
  FiShield,
  FiExternalLink,
  FiDownload,
  FiCheckCircle,
  FiAlertTriangle,
  FiCode,
  FiLock,
  FiLayers,
} from 'react-icons/fi'

export default function SampleReportSection() {
  const [activeTab, setActiveTab] = useState('summary')

  return (
    <section id="sample-report" className="py-20 md:py-28 border-t border-slate-800/80 bg-slate-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            <FiShield size={12} />
            Deliverable Showcase // Sample VAPT Report
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Sample Web Application Penetration Testing Audit Report
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Review an authentic, corporate-grade VAPT audit report demonstrating manual exploitation, CVSS 3.1 risk scoring, and developer remediation. Performed on a simulated staging environment (TryHackMe Bastion) in full compliance with non-disclosure ethics.
          </p>
        </div>

        {/* Main Showcase Container */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
          
          {/* Top Metadata Header Bar */}
          <div className="bg-slate-950/90 border-b border-slate-800/90 px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-200 font-semibold">DOCUMENT CLASSIFICATION:</span>
              <span className="px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                SAMPLE DELIVERABLE // SIMULATED LAB
              </span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <span>Target: <strong className="text-slate-200">Bastion Architecture (THM)</strong></span>
              <span>•</span>
              <span>Toolchain: <strong className="text-cyan-400">Burp Suite Pro</strong></span>
            </div>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Key Highlights & Metrics (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
                  <FiLayers size={13} />
                  <span>ASSESSMENT SNAPSHOT &amp; VULNERABILITY MATRIX</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-100 mb-3">
                  Critical Union-Based SQL Injection &amp; Access Control Audit
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  This 5-page sample deliverable illustrates how findings are structured for both C-suite executives and software engineers: clear business impact summaries, exact Burp Suite Repeater reproduction steps, and secure parameterized code fixes.
                </p>

                {/* Severity Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5">
                    <div className="text-[11px] font-mono font-bold text-rose-400 uppercase">1x Critical (CVSS 9.8)</div>
                    <div className="text-xs text-slate-200 font-semibold mt-1">Union SQLi &amp; Exfiltration</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Direct DB schema &amp; data dump</div>
                  </div>

                  <div className="bg-amber-950/20 border border-amber-500/30 rounded-2xl p-3.5">
                    <div className="text-[11px] font-mono font-bold text-amber-400 uppercase">1x Medium (CVSS 6.5)</div>
                    <div className="text-xs text-slate-200 font-semibold mt-1">Header Access Bypass</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Privilege check via client header</div>
                  </div>

                  <div className="bg-amber-950/20 border border-amber-500/30 rounded-2xl p-3.5">
                    <div className="text-[11px] font-mono font-bold text-amber-400 uppercase">1x Medium (CVSS 5.3)</div>
                    <div className="text-xs text-slate-200 font-semibold mt-1">Verbose 500 Error Leak</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Raw SQL syntax disclosed</div>
                  </div>
                </div>

                {/* Tabs Preview */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-2 mb-3">
                    <button
                      onClick={() => setActiveTab('summary')}
                      className={`text-xs font-mono px-2.5 py-1 rounded transition-colors ${
                        activeTab === 'summary'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Executive Summary
                    </button>
                    <button
                      onClick={() => setActiveTab('poc')}
                      className={`text-xs font-mono px-2.5 py-1 rounded transition-colors ${
                        activeTab === 'poc'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Technical PoC
                    </button>
                    <button
                      onClick={() => setActiveTab('remediation')}
                      className={`text-xs font-mono px-2.5 py-1 rounded transition-colors ${
                        activeTab === 'remediation'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Remediation Code
                    </button>
                  </div>

                  {activeTab === 'summary' && (
                    <div className="text-xs text-slate-300 space-y-2 font-sans leading-relaxed">
                      <p>
                        <strong className="text-cyan-400">Scope:</strong> Grey-Box assessment on staging HTTP endpoints following OWASP WSTG v4.2 standards.
                      </p>
                      <p>
                        <strong className="text-cyan-400">Risk Assessment:</strong> Unauthenticated attacker could chain input injection to extract administrative records, bypass internal routing logic, and inspect database metadata.
                      </p>
                    </div>
                  )}

                  {activeTab === 'poc' && (
                    <div className="text-xs font-mono text-slate-300 space-y-1.5 leading-relaxed bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                      <div className="text-emerald-400 font-semibold">{'// 1. Schema discovery via Repeater:'}</div>
                      <div className="text-cyan-300 break-all">{'/about/0 UNION ALL SELECT group_concat(column_name),null,null,null,null FROM information_schema.columns WHERE table_name="people"'}</div>
                      <div className="text-emerald-400 font-semibold mt-2">{'// 2. Sensitive executive data extraction:'}</div>
                      <div className="text-cyan-300 break-all">{'/about/0 UNION ALL SELECT notes,null,null,null,null FROM people WHERE id=1'}</div>
                    </div>
                  )}

                  {activeTab === 'remediation' && (
                    <div className="text-xs font-mono text-slate-300 space-y-1.5 leading-relaxed bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                      <div className="text-rose-400 font-semibold">{'// Vulnerable Anti-Pattern:'}</div>
                      <div className="text-slate-400">{'const query = `SELECT * FROM people WHERE id = ${req.params.id}`;'}</div>
                      <div className="text-emerald-400 font-semibold mt-2">{'// Secure Prepared Statement:'}</div>
                      <div className="text-cyan-300">{"const query = 'SELECT id, name, title, bio FROM people WHERE id = $1';"}</div>
                      <div className="text-cyan-300">{'const result = await db.query(query, [parseInt(id, 10)]);'}</div>
                    </div>
                  )}
                </div>

              </div>

              {/* Ethics / Transparency Notice */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-400 leading-relaxed font-mono">
                <FiLock className="text-cyan-400 shrink-0 mt-0.5" size={14} />
                <span>
                  <strong className="text-slate-200">Ethical Non-Disclosure Compliance:</strong> Real client vulnerabilities are strictly protected under confidentiality agreements. This deliverable utilizes a simulated target to showcase documentation quality without compromising private client systems.
                </span>
              </div>

            </div>

            {/* Right Column: PDF Download / Action Cards (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
              
              <div>
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                  Deliverable Downloads
                </span>
                <h4 className="text-lg font-bold text-slate-100 mb-2">
                  Inspect the Full Deliverables
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed mb-6">
                  Download the compiled corporate VAPT audit deliverable or inspect the raw hands-on TryHackMe technical writeup.
                </p>

                {/* Primary Deliverable: Corporate VAPT PDF */}
                <a
                  href="/assets/Raja_Mourya_Sample_VAPT_Report.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-cyan-950/60 to-slate-900 border border-cyan-500/40 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] transition-all group mb-4 text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                      <FiFileText size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        Sample VAPT Audit Report
                        <span className="px-1.5 py-0.2 rounded bg-cyan-900/60 text-cyan-300 text-[10px] font-mono">PDF</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        5-Page Corporate Deliverable (CVSS 3.1 &amp; Fixes)
                      </div>
                    </div>
                  </div>
                  <FiDownload className="text-cyan-400 group-hover:translate-y-0.5 transition-transform shrink-0" size={16} />
                </a>

                {/* Secondary Deliverable 1: Burp Suite The Basics */}
                <a
                  href="/assets/Burp_Suite_The_Basics_Writeup.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all group text-left mb-2"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 group-hover:text-cyan-400 transition-colors shrink-0">
                      <FiExternalLink size={15} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        Burp Suite: The Basics &amp; XSS
                        <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">PDF</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        13-Page Guide: Intercept, Scoping &amp; Reflected XSS
                      </div>
                    </div>
                  </div>
                  <FiDownload className="text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" size={14} />
                </a>

                {/* Secondary Deliverable 2: Burp Suite Repeater SQLi */}
                <a
                  href="/assets/Burp_Suite_Repeater_Writeup.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all group text-left mb-2"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 group-hover:text-cyan-400 transition-colors shrink-0">
                      <FiExternalLink size={15} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        Burp Repeater &amp; Union SQLi
                        <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">PDF</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        6-Page Web Exploitation &amp; CEO Exfiltration
                      </div>
                    </div>
                  </div>
                  <FiDownload className="text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" size={14} />
                </a>

                {/* Secondary Deliverable 3: Nmap Live Host Discovery */}
                <a
                  href="/assets/Nmap_Live_Host_Discovery_Writeup.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all group text-left"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 group-hover:text-cyan-400 transition-colors shrink-0">
                      <FiExternalLink size={15} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        Nmap Live Host Discovery
                        <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">PDF</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        7-Page Subnet Recon, ARP/ICMP &amp; TCP/UDP Probes
                      </div>
                    </div>
                  </div>
                  <FiDownload className="text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" size={14} />
                </a>
              </div>

              {/* Assessment Consultant Tag */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">Assessed By:</span>
                <span className="font-semibold text-slate-200">
                  Raja Babulal Mourya <span className="text-cyan-400 font-mono">(@blackbox273)</span>
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
