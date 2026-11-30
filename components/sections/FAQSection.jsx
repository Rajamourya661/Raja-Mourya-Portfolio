'use client'

import { useState } from 'react'
import {
  FiHelpCircle,
  FiChevronDown,
  FiShield,
  FiLock,
  FiClock,
  FiCheckCircle,
  FiMail,
  FiCode,
} from 'react-icons/fi'
import profile from '@/data/profile.json'

const FAQS = [
  {
    id: 'downtime-safety',
    icon: FiShield,
    question: 'Will penetration testing cause downtime or disrupt our live production users?',
    answer:
      'No. All security audits follow safe, non-destructive methodologies with strictly rate-limited fuzzing to prevent service degradation. Testing can be scheduled during off-peak traffic hours or conducted against a representative staging/pre-production environment to guarantee zero business disruption.',
  },
  {
    id: 'nda-confidentiality',
    icon: FiLock,
    question: 'Do you sign Non-Disclosure Agreements (NDAs) before reviewing our systems?',
    answer:
      'Yes, absolutely. Client confidentiality is non-negotiable. I execute a mutual Non-Disclosure Agreement (NDA) before receiving any proprietary architecture details, target scopes, or credentials. All findings, logs, and communication remain strictly confidential and are never shared publicly.',
  },
  {
    id: 'prerequisites-access',
    icon: FiCode,
    question: 'What access and prerequisites do you need from our team to begin?',
    answer:
      'For Web & API assessments (Grey-Box recommended), we typically require: target URLs/domains, test credentials (e.g. low-privilege user and admin accounts to verify privilege boundaries), API documentation (Postman collection or Swagger spec if available), and IP whitelisting for our test scanners.',
  },
  {
    id: 'report-structure',
    icon: FiCheckCircle,
    question: 'How is the final VAPT audit report structured and delivered?',
    answer:
      'You receive a comprehensive dual-audience PDF report: an Executive Summary with business risk context and CVSS 3.1 severity scores for C-suite leadership, alongside step-by-step reproduction code, Burp Suite Proof-of-Concepts (PoCs), and developer remediation patches for your engineering team.',
  },
  {
    id: 'dev-support-retest',
    icon: FiHelpCircle,
    question: 'Do you guide our developers on fixing vulnerabilities, and is retesting included?',
    answer:
      'Yes. The engagement does not end at report handover. I provide post-audit consultation to help your development team interpret findings and apply secure code patterns. Every engagement includes 1x complimentary retest within 30 days of patch deployment to verify that all reported vulnerabilities are 100% resolved.',
  },
  {
    id: 'turnaround-time',
    icon: FiClock,
    question: 'What is the standard turnaround time for a security assessment?',
    answer:
      'Standard web application and API penetration tests typically take 3 to 5 business days from kickoff to deliverable handover, depending on scope complexity and endpoint count. Expedited timelines are available for pre-launch or urgent investor/compliance audit deadlines.',
  },
]

export default function FAQSection() {
  const [openId, setOpenId] = useState('downtime-safety')

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section id="faq" className="py-20 md:py-28 border-t border-slate-800/80 bg-slate-950/40 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-3">
            <FiHelpCircle size={13} />
            Client Assurance &amp; Scope FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Everything you need to know about scoping, safety guarantees, non-disclosure agreements, and engagement deliverables.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-14">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id
            const Icon = faq.icon
            return (
              <div
                key={faq.id}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? 'bg-slate-900/90 border-cyan-500/40 shadow-xl shadow-cyan-950/20'
                    : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-300'
                          : 'bg-slate-800/60 border border-slate-700/60 text-slate-400'
                      }`}
                    >
                      <Icon size={17} />
                    </div>
                    <span
                      className={`text-sm sm:text-base font-semibold transition-colors ${
                        isOpen ? 'text-cyan-300' : 'text-slate-200'
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <FiChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-cyan-400' : 'text-slate-500'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 mt-1 font-sans">
                    <p className="pl-12">{faq.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom Contact Reassurance Card */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
              <FiMail size={22} />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-100 mb-1">
                Have a unique architecture or scope requirement?
              </h4>
              <p className="text-xs text-slate-400">
                Share your target parameters under strict NDA and receive a tailored assessment proposal.
              </p>
            </div>
          </div>

          <a
            href={`mailto:${profile.email}?subject=Inquiry:%20Custom%20Security%20Assessment%20Scope`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all shrink-0"
          >
            <FiMail size={15} />
            <span>Inquire Directly</span>
          </a>
        </div>

      </div>
    </section>
  )
}
