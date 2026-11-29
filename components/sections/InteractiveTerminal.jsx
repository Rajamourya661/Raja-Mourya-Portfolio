'use client'

import { useState, useRef, useEffect } from 'react'
import { FiTerminal, FiMaximize2, FiCopy, FiCheck, FiCornerDownLeft } from 'react-icons/fi'
import profile from '@/data/profile.json'

const COMMAND_OUTPUTS = {
  help: [
    { type: 'info', text: 'AVAILABLE TERMINAL COMMANDS:' },
    { type: 'cmd', text: '  whoami          Display identity, roles, and current focus' },
    { type: 'cmd', text: '  services        Show professional VAPT & forensic consulting offerings' },
    { type: 'cmd', text: '  skills          Show technical competencies & tools' },
    { type: 'cmd', text: '  projects        List major cybersecurity projects & labs' },
    { type: 'cmd', text: '  experience      Display career journey & law enforcement cell roles' },
    { type: 'cmd', text: '  certs           Show verified certifications (CEH, BJA, etc.)' },
    { type: 'cmd', text: '  stats           Show TryHackMe & HackTheBox global rankings' },
    { type: 'cmd', text: '  scan            Run a simulated network security port scan' },
    { type: 'cmd', text: '  contact         Show email and verified profile links' },
    { type: 'cmd', text: '  clear           Clear the terminal console' },
  ],
  whoami: [
    { type: 'highlight', text: `NAME:     ${profile.name.full}` },
    { type: 'text',      text: `ROLE:     ${profile.roles.detailed}` },
    { type: 'text',      text: `LOCATION: ${profile.location.based} (Availability: ${profile.location.availability})` },
    { type: 'text',      text: `BIO:      ${profile.bio}` },
    { type: 'success',   text: `STATUS:   [● ACTIVE] Open for Freelance VAPT & Incident Investigations` },
  ],
  services: [
    { type: 'highlight', text: '🛡️ SECURITY CONSULTING & AUDIT SERVICES:' },
    { type: 'success',   text: '1. Web Application & API Penetration Testing' },
    { type: 'text',      text: '   OWASP Top 10, IDOR, Broken Authentication, Business Logic Flaws.' },
    { type: 'success',   text: '2. Digital Forensics & Incident Response (DFIR)' },
    { type: 'text',      text: '   Post-breach triage, memory/disk acquisition, cyber fraud investigation.' },
    { type: 'success',   text: '3. Active Directory & Network Security Audits' },
    { type: 'text',      text: '   Internal privilege escalation, BloodHound paths, Kerberoasting simulation.' },
    { type: 'success',   text: '4. AI & ML Threat Defense' },
    { type: 'text',      text: '   Deepfake/voice clone detection, model prompt injection hardening.' },
    { type: 'info',      text: '   Deliverables: Executive Risk Summary + Technical PoC Patches + Free Retest.' },
    { type: 'link',      text: `   Inquire: mailto:${profile.email}` },
  ],
  skills: [
    { type: 'highlight', text: '[+] OFFENSIVE SECURITY & VAPT' },
    { type: 'text',      text: '    - Web AppSec (OWASP Top 10, IDOR, SSRF, SQLi, XSS, Broken Auth)' },
    { type: 'text',      text: '    - Active Directory Exploitation, Kerberoasting, Privilege Escalation' },
    { type: 'text',      text: '    - Reconnaissance, OSINT, API Security Testing' },
    { type: 'highlight', text: '[+] DIGITAL FORENSICS & DFIR' },
    { type: 'text',      text: '    - Evidence Acquisition, Memory Forensics, Volatility, FTK Imager' },
    { type: 'text',      text: '    - Cyber Fraud Investigation, Malware Analysis, Chain of Custody' },
    { type: 'highlight', text: '[+] TOOLS & PLATFORMS' },
    { type: 'text',      text: '    - Burp Suite Pro, Kali Linux, Nmap, Metasploit, Autopsy, BloodHound' },
    { type: 'text',      text: '    - Python, FastAPI, Docker, PyTorch, Linux Bash Scripting' },
  ],
  projects: [
    { type: 'highlight', text: '1. KAVACH AI Pro [National Finalist - India Innovates 2026]' },
    { type: 'text',      text: '   AI Deepfake Detection, Voice Fraud & Threat Intelligence Platform' },
    { type: 'link',      text: '   Repo: https://github.com/Rajamourya661/Ai-Kavach-Pro' },
    { type: 'highlight', text: '2. AI Bug Hunter Pro [Automated VAPT Framework]' },
    { type: 'text',      text: '   Custom automation framework scanning 55+ vulnerability classes' },
    { type: 'link',      text: '   Repo: https://github.com/Rajamourya661/Ai-Bughunter' },
    { type: 'highlight', text: '3. Active Directory Security Lab [Red Team]' },
    { type: 'text',      text: '   Enterprise AD attack simulation, BloodHound pathing & Kerberoasting' },
    { type: 'link',      text: '   Repo: https://github.com/Rajamourya661/active-directory-security-lab' },
  ],
  experience: [
    { type: 'highlight', text: '[2026 – Present] Freelance Cyber Security Consultant' },
    { type: 'text',      text: '  Vulnerability assessments, web pen testing, and OSINT audits.' },
    { type: 'highlight', text: '[Jul 2025 – Dec 2025] Vadodara Cyber Cell (Analyst Intern)' },
    { type: 'text',      text: '  End-to-end VAPT, digital forensic evidence acquisition, and malware analysis.' },
    { type: 'highlight', text: '[Dec 2023 – Jun 2025] Parul University (Administrative Exec)' },
    { type: 'text',      text: '  Secure data workflows, system administration, and SQL databases.' },
    { type: 'highlight', text: '[May 2021 – Jul 2021] Cyber Crime Police Station, Thane (Intern)' },
    { type: 'text',      text: '  Real-world cybercrime investigations, phishing analysis, and evidence tracing.' },
  ],
  certs: [
    { type: 'success', text: '✓ CEH  - Certified Ethical Hacker (EC-Council)' },
    { type: 'success', text: '✓ BJA  - Blue Team Junior Analyst (Security Blue Team)' },
    { type: 'success', text: '✓ CNSP - Certified Network Security Practitioner (SecOps Group)' },
    { type: 'success', text: '✓ DFE  - Digital Forensics Essentials (EC-Council)' },
    { type: 'success', text: '✓ LCI  - Linux Certified Investigator (CSI Linux)' },
    { type: 'success', text: '✓ DFC  - Digital Forensics Certification (Charles Sturt University)' },
  ],
  stats: [
    { type: 'highlight', text: '🏆 TRYHACKME VERIFIED METRICS (@blackbox273):' },
    { type: 'success',   text: '  [✓] Global Ranking:   TOP 1% WORLDWIDE' },
    { type: 'success',   text: '  [✓] Capability Score: 90 / 100' },
    { type: 'success',   text: '  [✓] Highest League:   Gold League' },
    { type: 'success',   text: '  [✓] Highest Streak:   42 Days Consecutive' },
    { type: 'success',   text: '  [✓] Yearly Activity:  1,920+ attack/defense challenges logged' },
    { type: 'text',      text: '  [✓] Member Since:     October 2022 (India)' },
    { type: 'text',      text: '  [✓] Profile URL:      https://tryhackme.com/p/blackbox273' },
    { type: 'highlight', text: '🏆 COMPETITIVE CTF FINISHES:' },
    { type: 'text',      text: '  [✓] HASBL CTF:        3rd Position Podium Finish' },
    { type: 'text',      text: '  [✓] Sudo Override:    4th Position Nationally (IIT Patna NJACK)' },
    { type: 'text',      text: '  [✓] Design-A-Thon:    4th Place (VNR Engineering)' },
    { type: 'text',      text: '  [✓] India Innovates:  National Finalist (KAVACH AI)' },
  ],
  scan: [
    { type: 'info',      text: '[*] Initializing automated reconnaissance scan on target: raja.security.corp ...' },
    { type: 'text',      text: '[*] SYN Stealth Scan with OS and service version detection ...' },
    { type: 'success',   text: '[+] Host is UP (0.0014s latency).' },
    { type: 'text',      text: '    PORT      STATE SERVICE       VERSION' },
    { type: 'highlight', text: '    22/tcp    OPEN  ssh           OpenSSH 9.6p1 (Debian)' },
    { type: 'highlight', text: '    80/tcp    OPEN  http          nginx/1.24.0 (Reverse Proxy)' },
    { type: 'highlight', text: '    443/tcp   OPEN  https         TLSv1.3 Strong Cipher Suite' },
    { type: 'highlight', text: '    8080/tcp  OPEN  http-api      FastAPI Security Engine' },
    { type: 'success',   text: '[✓] Nmap scan report: Target audited by Raja Mourya. 0 Critical vulnerabilities exposed.' },
  ],
  contact: [
    { type: 'highlight', text: `Email:      ${profile.email}` },
    { type: 'text',      text: 'LinkedIn:   https://www.linkedin.com/in/raja-mourya-156a50263' },
    { type: 'text',      text: 'GitHub:     https://github.com/Rajamourya661' },
    { type: 'text',      text: 'TryHackMe:  https://tryhackme.com/p/blackbox273' },
    { type: 'text',      text: 'HackTheBox: https://profile.hackthebox.com/profile/019e7b37-a6c7-725e-b107-e1086a15f389' },
  ],
}

const QUICK_COMMANDS = ['help', 'whoami', 'services', 'skills', 'projects', 'stats', 'scan', 'clear']

export default function InteractiveTerminal() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { type: 'info', text: 'AsterionOS v6.8-sec (x86_64) — Interactive Cyber Terminal' },
    { type: 'text', text: "Welcome to Raja Mourya's Security Shell. Type 'help' or click any command chip below." },
  ])
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [copied, setCopied] = useState(false)

  const terminalEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const executeCommand = (cmdStr) => {
    const raw = cmdStr.trim().toLowerCase()
    if (!raw) return

    setCmdHistory((prev) => [...prev, raw])
    setHistoryIndex(-1)

    // Add user command entry
    const newEntries = [{ type: 'prompt', text: `raja@security:~$ ${raw}` }]

    if (raw === 'clear') {
      setHistory([])
      setInput('')
      return
    }

    if (raw === 'sudo' || raw.startsWith('sudo ')) {
      newEntries.push({
        type: 'error',
        text: 'Permission denied: incident has been reported to Raja Mourya (VAPT Lead).',
      })
    } else if (COMMAND_OUTPUTS[raw]) {
      newEntries.push(...COMMAND_OUTPUTS[raw])
    } else {
      newEntries.push({
        type: 'error',
        text: `zsh: command not found: '${raw}'. Type 'help' to see valid commands.`,
      })
    }

    setHistory((prev) => [...prev, ...newEntries])
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      const nextIdx = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIdx)
      setInput(cmdHistory[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex === -1) return
      if (historyIndex < cmdHistory.length - 1) {
        const nextIdx = historyIndex + 1
        setHistoryIndex(nextIdx)
        setInput(cmdHistory[nextIdx])
      } else {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  const copyTerminalOutput = () => {
    const textToCopy = history.map((item) => item.text).join('\n')
    navigator.clipboard.writeText(textToCopy)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="terminal" className="pt-2 pb-16 md:pt-4 md:pb-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-xs font-mono text-cyan-300 mb-3">
            <FiTerminal size={12} />
            Live Shell Simulator
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight mb-2">
            Interactive Security CLI
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Execute real-time commands to query audit credentials, simulated port scans, tools, and project repositories.
          </p>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          <span className="text-[11px] font-mono text-slate-500 mr-1">Quick Run:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              onClick={() => executeCommand(cmd)}
              className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 text-slate-400 transition-all hover:bg-slate-800/80 active:scale-95"
            >
              ${cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden font-mono text-xs sm:text-sm leading-relaxed backdrop-blur-md">
          
          {/* Title Bar */}
          <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600/50 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-600/50 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/50 inline-block" />
              <span className="ml-2 text-xs text-slate-400 font-mono hidden sm:inline">
                raja@security-kali: ~ (zsh)
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="hidden sm:flex items-center gap-1.5 text-emerald-400 text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ONLINE (256-bit AES)
              </span>

              <button
                onClick={copyTerminalOutput}
                className="hover:text-cyan-400 flex items-center gap-1 text-slate-400 text-[11px] px-2 py-0.5 rounded hover:bg-slate-800 transition-colors"
                title="Copy Terminal Logs"
              >
                {copied ? <FiCheck size={13} className="text-emerald-400" /> : <FiCopy size={13} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Terminal Screen Body */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-6 min-h-[340px] max-h-[460px] overflow-y-auto cursor-text space-y-1.5"
          >
            {history.map((item, idx) => {
              if (item.type === 'prompt') {
                return (
                  <div key={idx} className="text-cyan-400 font-bold pt-2">
                    {item.text}
                  </div>
                )
              }
              if (item.type === 'highlight') {
                return (
                  <div key={idx} className="text-cyan-300 font-semibold">
                    {item.text}
                  </div>
                )
              }
              if (item.type === 'success') {
                return (
                  <div key={idx} className="text-emerald-400">
                    {item.text}
                  </div>
                )
              }
              if (item.type === 'error') {
                return (
                  <div key={idx} className="text-red-400">
                    {item.text}
                  </div>
                )
              }
              if (item.type === 'link') {
                return (
                  <div key={idx} className="text-sky-400 underline pl-2">
                    {item.text}
                  </div>
                )
              }
              if (item.type === 'info') {
                return (
                  <div key={idx} className="text-slate-400 font-semibold border-b border-slate-900 pb-1">
                    {item.text}
                  </div>
                )
              }
              return (
                <div key={idx} className="text-slate-300 whitespace-pre-wrap">
                  {item.text}
                </div>
              )
            })}

            {/* Input Line */}
            <div className="flex items-center gap-2 pt-2 text-cyan-400 font-bold">
              <span>raja@security:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command (e.g. 'help', 'scan', 'skills')..."
                className="flex-grow bg-transparent text-slate-100 outline-none font-mono placeholder:text-slate-600 placeholder:font-normal text-xs sm:text-sm caret-cyan-400"
                autoComplete="off"
                spellCheck="false"
              />
              <button
                onClick={() => executeCommand(input)}
                className="text-slate-500 hover:text-cyan-400 p-1"
                aria-label="Send command"
              >
                <FiCornerDownLeft size={14} />
              </button>
            </div>

            <div ref={terminalEndRef} />
          </div>

        </div>

      </div>
    </section>
  )
}
