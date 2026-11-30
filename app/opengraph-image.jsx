import { SITE_URL } from '@/lib/siteConfig'
import { ImageResponse } from 'next/og'
import profile from '@/data/profile.json'

export const runtime = 'edge'

export const alt = `${profile.name.full} | ${profile.roles.short}`

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#020617',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
          position: 'relative',
          padding: '54px 64px',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Cyber Grid Glows */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: 999,
            background: 'rgba(6,182,212,0.12)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -100,
            left: -100,
            width: 450,
            height: 450,
            borderRadius: 999,
            background: 'rgba(2,132,199,0.10)',
          }}
        />

        {/* TOP STATUS ROW */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 18px',
              borderRadius: 999,
              background: 'rgba(6,182,212,0.10)',
              border: '1px solid rgba(6,182,212,0.35)',
              fontSize: 14,
              fontWeight: 700,
              color: '#38bdf8',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: '#34d399',
              }}
            />
            <span>VAPT &amp; Digital Forensics Consultant</span>
          </div>

          <div
            style={{
              fontSize: 14,
              color: '#94a3b8',
              letterSpacing: 1,
              fontWeight: 600,
            }}
          >
            CONFIDENTIAL SECURITY DELIVERABLES
          </div>
        </div>

        {/* MIDDLE HERO CONTENT */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            zIndex: 10,
            marginTop: 20,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              letterSpacing: -2,
              lineHeight: 1.1,
              color: '#ffffff',
            }}
          >
            Raja Babulal Mourya
          </div>

          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: '#38bdf8',
              marginTop: 10,
              letterSpacing: -0.5,
            }}
          >
            Offensive Security, Web VAPT &amp; Threat Defense Specialist
          </div>

          <div
            style={{
              fontSize: 18,
              color: '#94a3b8',
              marginTop: 12,
              maxWidth: 900,
              lineHeight: 1.5,
            }}
          >
            Experienced in practical law enforcement engagements with Vadodara Cyber Cell and Thane Cyber Crime. Proven manual exploitation (OWASP Top 10, SQLi, BAC) and developer remediation blueprints.
          </div>
        </div>

        {/* PILLARS & CREDENTIALS ROW */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(15,23,42,0.85)',
              border: '1px solid rgba(6,182,212,0.3)',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 800, color: '#38bdf8' }}>Top 1% Global</span>
            <span style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>TryHackMe (@blackbox273)</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(15,23,42,0.85)',
              border: '1px solid rgba(148,163,184,0.2)',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9' }}>Cyber Cell Alum</span>
            <span style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>Vadodara &amp; Thane Police</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(15,23,42,0.85)',
              border: '1px solid rgba(148,163,184,0.2)',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9' }}>CEH · BJA · CNSP</span>
            <span style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>Certified Professional</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(15,23,42,0.85)',
              border: '1px solid rgba(52,211,153,0.3)',
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 800, color: '#34d399' }}>Sample VAPT Report</span>
            <span style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>Verified PoCs Available</span>
          </div>
        </div>

        {/* BOTTOM DOMAIN BAR */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 16,
            borderTop: '1px solid rgba(30,41,59,0.9)',
            fontSize: 15,
            color: '#64748b',
            zIndex: 10,
          }}
        >
          <span style={{ color: '#38bdf8', fontWeight: 700, letterSpacing: 1 }}>
            rajamourya.vercel.app
          </span>
          <span>Zero False Positives · Strict NDA Supported · Free Retest Included</span>
        </div>
      </div>
    ),
    size
  )
}
