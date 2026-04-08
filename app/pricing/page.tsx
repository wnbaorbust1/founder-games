'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

// ─────────────────────────────────────────────
// Pricing tiers
// ─────────────────────────────────────────────
const TIERS = [
  {
    name: 'Digital License',
    price: '$5,000',
    period: '/year per campus',
    badge: 'Most Popular',
    highlight: true,
    includes: [
      '30 fully-developed lesson plans',
      'Student workbooks & rubrics',
      'TEKS crosswalk document',
      'Lifetime curriculum updates',
      'Teacher implementation guide',
      'Student platform access',
    ],
    cta: 'Purchase License',
    ctaHref: null,
  },
  {
    name: 'License + Teacher PD',
    price: '$10,000',
    period: '/year per campus',
    badge: null,
    highlight: false,
    includes: [
      'Everything in Digital License',
      '3-hour live PD with Samantha',
      'Implementation roadmap session',
      '90-day email support',
      'Recorded PD session',
      'Campus coaching call',
    ],
    cta: 'Request a Quote',
    ctaHref: null,
  },
  {
    name: 'Full Facilitation',
    price: 'From $15,000',
    period: '',
    badge: null,
    highlight: false,
    includes: [
      'Everything in License + PD',
      'Samantha delivers to students',
      'In-person or virtual delivery',
      'Full-semester facilitation',
      'Student Showcase event',
      'Press kit & media support',
    ],
    cta: 'Book a Call',
    ctaHref: null,
  },
]

// ─────────────────────────────────────────────
// Inquiry Form
// ─────────────────────────────────────────────
const ROLES = [
  'CTE Director',
  'Campus Administrator',
  'Department Chair',
  'Teacher',
  'District Administrator',
  'Grant Writer',
  'Other',
]

const FORMATS = [
  'One Semester (18 weeks)',
  'Full Year (36 weeks)',
  'After-School / Enrichment',
  'Not sure yet',
]

const HOW_HEARD = [
  'Social Media',
  'Colleague Referral',
  'Conference or Event',
  'Google Search',
  'Email Newsletter',
  'Other',
]

function InquiryForm() {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', phone: '',
    school_district: '', role: '', delivery_format: '',
    student_estimate: '', how_heard: '', message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (res.ok) {
      setSuccess(true)
    } else {
      setError('Something went wrong. Please email samantha@danielslegacygroup.com directly.')
    }
    setLoading(false)
  }

  const inputCls = 'w-full rounded-xl border border-fg-lavender px-4 py-3 text-sm text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:ring-2 focus:ring-fg-primary/40 bg-white'
  const labelCls = 'block text-sm font-semibold text-fg-dark mb-1.5'

  if (success) {
    return (
      <div className="bg-fg-teal/10 border border-fg-teal/30 rounded-2xl p-10 text-center space-y-4">
        <CheckCircle className="mx-auto text-fg-teal" size={48} />
        <p className="font-display font-bold text-2xl text-fg-dark">Proposal Request Sent!</p>
        <p className="text-fg-mid max-w-md mx-auto">
          Samantha will review your request and follow up within 1–2 business days.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[16px] p-8 space-y-6"
      style={{ boxShadow: '0 4px 32px rgba(0,0,0,0.08)' }}
    >
      <h2 className="font-display font-bold text-[28px] text-fg-dark">Request a Proposal</h2>

      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>First Name</label>
          <input required type="text" value={form.first_name} onChange={e => update('first_name', e.target.value)} placeholder="Alex" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Last Name</label>
          <input required type="text" value={form.last_name} onChange={e => update('last_name', e.target.value)} placeholder="Rivera" className={inputCls} />
        </div>
      </div>

      {/* Contact row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Email</label>
          <input required type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@district.edu" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Phone</label>
          <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="(512) 555-0100" className={inputCls} />
        </div>
      </div>

      {/* School */}
      <div>
        <label className={labelCls}>School / District</label>
        <input required type="text" value={form.school_district} onChange={e => update('school_district', e.target.value)} placeholder="Pflugerville ISD — McNeil High School" className={inputCls} />
      </div>

      {/* Dropdowns row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Your Role</label>
          <select required value={form.role} onChange={e => update('role', e.target.value)} className={inputCls}>
            <option value="">Select your role…</option>
            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Preferred Delivery Format</label>
          <select value={form.delivery_format} onChange={e => update('delivery_format', e.target.value)} className={inputCls}>
            <option value="">Select a format…</option>
            {FORMATS.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
      </div>

      {/* Student estimate + how heard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Estimated Number of Students</label>
          <input type="text" value={form.student_estimate} onChange={e => update('student_estimate', e.target.value)} placeholder="e.g. 120 across 3 classes" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>How Did You Hear About Us?</label>
          <select value={form.how_heard} onChange={e => update('how_heard', e.target.value)} className={inputCls}>
            <option value="">Select…</option>
            {HOW_HEARD.map(h => <option key={h} value={h}>{h}</option>)}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className={labelCls}>Message (optional)</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={e => update('message', e.target.value)}
          placeholder="Any specific questions, timeline, or goals for your campus…"
          className={`${inputCls} resize-none`}
        />
      </div>

      {error && (
        <p className="text-fg-red text-sm bg-fg-red/10 rounded-xl px-4 py-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-fg-primary text-white font-semibold rounded-xl py-4 text-[15px] hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? 'Sending…' : 'Send My Proposal Request'}
      </button>
    </form>
  )
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function PricingPage() {
  return (
    <main>

      {/* ── HERO ── */}
      <section className="pt-20 pb-16 bg-fg-bg text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          <span
            className="inline-block text-fg-primary font-medium text-[11px] tracking-[1.5px] px-[14px] py-[5px] rounded-[20px]"
            style={{ background: 'rgba(108,63,245,0.08)' }}
          >
            FLEXIBLE LICENSING FOR TEXAS DISTRICTS
          </span>
          <h1 className="font-display font-extrabold text-[48px] text-fg-dark">
            Choose Your Arena
          </h1>
          <p className="text-[17px] text-fg-mid max-w-xl mx-auto">
            Every tier includes the full 30-module curriculum. Pick the level of
            support that fits your campus.
          </p>
        </div>
      </section>

      {/* ── PRICING TIERS ── */}
      <section className="pb-24 bg-fg-bg">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {TIERS.map(({ name, price, period, badge, highlight, includes, cta }) => (
              <div
                key={name}
                className="rounded-[16px] p-7 bg-white flex flex-col"
                style={{
                  border: highlight ? '2px solid #6C3FF5' : '1px solid rgba(108,63,245,0.12)',
                  boxShadow: highlight ? '0 4px 32px rgba(108,63,245,0.15)' : '0 2px 12px rgba(0,0,0,0.05)',
                }}
              >
                {/* Badge */}
                {badge && (
                  <div className="mb-4">
                    <span className="bg-fg-primary text-white text-[11px] font-bold px-3 py-1 rounded-full">
                      {badge}
                    </span>
                  </div>
                )}

                <h3 className="font-display font-bold text-[20px] text-fg-dark">{name}</h3>
                <div className="mt-3 mb-6">
                  <span className="font-display font-extrabold text-[36px] text-fg-dark">{price}</span>
                  {period && <span className="text-[14px] text-fg-mid ml-1">{period}</span>}
                </div>

                {/* Feature list */}
                <ul className="space-y-3 flex-1 mb-8">
                  {includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] text-fg-mid">
                      <CheckCircle size={15} className="text-fg-teal shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#inquiry"
                  className="block text-center font-semibold text-[14px] py-3 rounded-xl transition-opacity hover:opacity-90"
                  style={
                    highlight
                      ? { background: '#6C3FF5', color: '#fff' }
                      : { background: 'rgba(108,63,245,0.08)', color: '#6C3FF5' }
                  }
                >
                  {cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DISTRICT LICENSING ── */}
      <section className="py-20 bg-fg-dark">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <h2 className="font-display font-bold text-[36px] text-white">
                District-Wide Licensing
              </h2>
              <p
                className="font-display font-extrabold text-[28px]"
                style={{ color: '#00D4AA' }}
              >
                $25,000 – $40,000 / year
              </p>
              <p className="text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Unlimited campuses. Multi-year discount pricing available. Custom
                implementation timeline and co-branded assets for your district.
              </p>
              <p
                className="text-[13px] px-4 py-3 rounded-xl"
                style={{ background: 'rgba(255,214,10,0.1)', color: 'rgba(255,214,10,0.9)', border: '1px solid rgba(255,214,10,0.2)' }}
              >
                <strong>BuyBoard vendor registration in progress.</strong> State purchasing
                contract coming soon for streamlined procurement.
              </p>
            </div>
            <div className="space-y-4">
              {[
                'All campuses under one agreement',
                'Dedicated implementation liaison',
                'Multi-year pricing locks in your rate',
                'Custom co-branded student platform',
                'District-wide teacher PD included',
                'Annual curriculum refresh at no cost',
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-3 text-[14px]" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  <CheckCircle size={15} style={{ color: '#00D4AA', flexShrink: 0 }} />
                  {feat}
                </div>
              ))}
              <a
                href="#inquiry"
                className="inline-flex mt-4 items-center bg-fg-primary text-white font-semibold text-[14px] px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
              >
                Request District Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── INQUIRY FORM ── */}
      <section id="inquiry" className="py-24 bg-fg-bg">
        <div className="max-w-2xl mx-auto px-6">
          <InquiryForm />
        </div>
      </section>

    </main>
  )
}
