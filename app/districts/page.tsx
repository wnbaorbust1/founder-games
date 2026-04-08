import Link from 'next/link'
import { CheckCircle, Award, ShieldCheck } from 'lucide-react'

// ─────────────────────────────────────────────
// TEKS Alignment Data
// ─────────────────────────────────────────────
const TEKS_ROWS = [
  {
    standard: '§127.762 — Entrepreneurial Mindset & Leadership',
    module: 'M1: Welcome to The Founder Games / M5: Set SMART Goals',
  },
  {
    standard: '§127.762 — Identifying Business Opportunities',
    module: 'M2: Identify Your Niche / M3: Map Your Audience',
  },
  {
    standard: '§127.763 — Minimum Viable Product (MVP) Creation',
    module: 'M6: Design Your MVP / M10: Build Your First Prototype',
  },
  {
    standard: '§127.763 — Business Planning & Financial Projections',
    module: 'M23: Pricing Strategies / M24: Launch Preparation',
  },
  {
    standard: '§127.764 — Value Proposition & Competitive Analysis',
    module: 'M4: Research AI Tools / M11: User Testing Basics',
  },
  {
    standard: '§127.764 — Pricing Models & Revenue Strategies',
    module: 'M23: Pricing Strategies',
  },
  {
    standard: '§127.765 — Launch Process & Go-to-Market Strategy',
    module: 'M22: Marketing Your AI / M25: Soft Launch / M28: Full Launch Day',
  },
  {
    standard: '§127.765 — Ethics, Privacy & Responsible Innovation',
    module: 'M13: AI Ethics and Responsibility / M19: Security and Privacy',
  },
  {
    standard: '§127.766 — Entrepreneurial Experience & Reflection',
    module: 'M7: Week 1 Reflection / M14, M21 / M29: Post-Launch Analysis',
  },
]

// ─────────────────────────────────────────────
// Credential Cards
// ─────────────────────────────────────────────
const CREDENTIALS = [
  {
    icon: CheckCircle,
    iconColor: '#6C3FF5',
    iconBg: 'rgba(108,63,245,0.08)',
    title: 'PfISD Educator',
    desc: 'Built by a current Pflugerville ISD classroom teacher who understands the daily realities of Texas public school instruction.',
  },
  {
    icon: Award,
    iconColor: '#00D4AA',
    iconBg: 'rgba(0,212,170,0.08)',
    title: 'CPD Certified AI Consultant',
    desc: 'Continuing Professional Development certified in AI integration, ensuring students learn only vetted, ethical, and practical tools.',
  },
  {
    icon: ShieldCheck,
    iconColor: '#FFD60A',
    iconBg: 'rgba(255,214,10,0.12)',
    title: 'SDVOSB Certified',
    desc: 'Service-Disabled Veteran-Owned Small Business certified — qualifying for specific state procurement and purchasing pathways.',
  },
]

// ─────────────────────────────────────────────
// Delivery Options
// ─────────────────────────────────────────────
const DELIVERY = [
  {
    format: 'One Semester',
    duration: '18 Weeks',
    desc: 'The full 30-module campaign compressed into one semester. Ideal for CTE, Business, or Entrepreneurship courses.',
    credit: '0.5 – 1 Credit Hour',
    price: 'From $5,000/campus',
    color: '#6C3FF5',
  },
  {
    format: 'Full Year',
    duration: '36 Weeks',
    desc: 'Extended pacing with deeper dives, guest speakers, and a full school-year Showcase event. Maximum impact.',
    credit: '1 Credit Hour',
    price: 'From $8,000/campus',
    color: '#00D4AA',
  },
  {
    format: 'After-School',
    duration: 'Flexible',
    desc: 'Club or enrichment format — 2× per week, 90 minutes per session. Great for entrepreneurship clubs and CTE pathways.',
    credit: 'Extracurricular',
    price: 'From $3,500/campus',
    color: '#FF4D6D',
  },
]

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function DistrictsPage() {
  return (
    <main>

      {/* ── HERO ── */}
      <section
        className="py-24"
        style={{ background: 'linear-gradient(160deg, #F0ECFF 0%, #E8E0FF 100%)' }}
      >
        <div className="max-w-5xl mx-auto px-6 text-center space-y-7">
          <span
            className="inline-block text-fg-primary font-medium text-[11px] tracking-[1.5px] px-[14px] py-[5px] rounded-[20px]"
            style={{ background: 'rgba(108,63,245,0.10)' }}
          >
            FOR CTE DIRECTORS AND ADMINISTRATORS
          </span>
          <h1 className="font-display font-extrabold text-[48px] text-fg-dark leading-tight max-w-3xl mx-auto">
            A TEKS-Aligned Curriculum Districts Can Trust
          </h1>
          <p className="text-[18px] text-fg-mid max-w-[560px] mx-auto leading-relaxed">
            Every module maps directly to 19 TAC Chapter 127 Entrepreneurship standards —
            adopted 2023, implemented 2024–2025. No guesswork. No gaps.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/pricing"
              className="inline-flex items-center bg-fg-primary text-white font-medium text-[15px] px-7 py-3.5 rounded-[10px] hover:opacity-90 transition-opacity"
            >
              Request a Proposal
            </Link>
            <Link
              href="/the-game"
              className="inline-flex items-center border-2 border-fg-primary text-fg-primary font-medium text-[15px] px-7 py-3.5 rounded-[10px] hover:bg-fg-primary/5 transition-colors"
            >
              See the Curriculum
            </Link>
          </div>
        </div>
      </section>

      {/* ── TEKS ALIGNMENT TABLE ── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-[32px] text-fg-dark">
              Mapped to 19 TAC Chapter 127, Subchapter F
            </h2>
            <p className="text-[15px] text-fg-mid mt-2">
              Entrepreneurship TEKS, Adopted 2023 · Implemented 2024–2025
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-fg-lavender">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#6C3FF5' }}>
                  <th className="text-left px-6 py-4 text-white font-semibold text-[13px] uppercase tracking-wide w-1/2">
                    Texas TEKS Standard
                  </th>
                  <th className="text-left px-6 py-4 text-white font-semibold text-[13px] uppercase tracking-wide w-1/2">
                    The Founder Games Module
                  </th>
                </tr>
              </thead>
              <tbody>
                {TEKS_ROWS.map(({ standard, module }, i) => (
                  <tr
                    key={i}
                    style={{ background: i % 2 === 0 ? '#F8F5FF' : '#FFFFFF' }}
                  >
                    <td className="px-6 py-4 text-fg-dark font-medium leading-snug border-r border-fg-lavender">
                      {standard}
                    </td>
                    <td className="px-6 py-4 text-fg-mid leading-snug">
                      {module}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── WHY DISTRICTS CHOOSE THIS ── */}
      <section className="py-20 bg-fg-bg">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-[32px] text-fg-dark">
              Why Districts Choose This
            </h2>
            <p className="text-[16px] text-fg-mid mt-3 max-w-xl mx-auto">
              Credentials that matter to administrators and grant reviewers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREDENTIALS.map(({ icon: Icon, iconColor, iconBg, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-[16px] p-7 space-y-4"
                style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: iconBg }}
                >
                  <Icon size={22} style={{ color: iconColor }} />
                </div>
                <h3 className="font-display font-bold text-[18px] text-fg-dark">{title}</h3>
                <p className="text-[14px] text-fg-mid leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DELIVERY OPTIONS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-[32px] text-fg-dark">
              Delivery Options
            </h2>
            <p className="text-[16px] text-fg-mid mt-3">
              Flexible formats designed to fit your campus schedule and budget.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERY.map(({ format, duration, desc, credit, price, color }) => (
              <div
                key={format}
                className="rounded-[16px] p-7 bg-white border border-fg-lavender space-y-4"
                style={{ borderTop: `4px solid ${color}` }}
              >
                <div>
                  <p className="font-display font-bold text-[20px] text-fg-dark">{format}</p>
                  <p className="text-[13px] font-semibold mt-0.5" style={{ color }}>
                    {duration}
                  </p>
                </div>
                <p className="text-[14px] text-fg-mid leading-relaxed">{desc}</p>
                <div className="pt-2 space-y-1.5 border-t border-fg-lavender">
                  <p className="text-[13px] text-fg-mid">
                    <span className="font-semibold text-fg-dark">Credit:</span> {credit}
                  </p>
                  <p className="text-[14px] font-bold" style={{ color }}>
                    {price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STICKY BOTTOM CTA (desktop) ── */}
      <div
        className="hidden md:flex fixed bottom-0 inset-x-0 z-40 items-center justify-between px-10 py-4 bg-white border-t border-fg-lavender"
        style={{ boxShadow: '0 -2px 20px rgba(0,0,0,0.07)' }}
      >
        <p className="font-display font-bold text-[17px] text-fg-dark">
          Bring The Founder Games to Your District
        </p>
        <Link
          href="/pricing"
          className="bg-fg-primary text-white font-medium text-[14px] px-6 py-3 rounded-[10px] hover:opacity-90 transition-opacity"
        >
          Request a Proposal
        </Link>
      </div>

      {/* Spacer so sticky bar doesn't cover last section */}
      <div className="hidden md:block h-20" />

    </main>
  )
}
