import Link from 'next/link'

// ─────────────────────────────────────────────
// Section 1 — Hero
// ─────────────────────────────────────────────
function Hero() {
  const stats = [
    { number: '30',    label: 'Modules'              },
    { number: 'TEKS',  label: 'Aligned'              },
    { number: '100%',  label: 'Free Tools'           },
    { number: 'Every', label: 'Student Launches'     },
  ]

  return (
    <section className="min-h-screen bg-fg-bg flex items-center">
      <div className="max-w-6xl mx-auto px-6 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div className="space-y-8">

            {/* Badge pill */}
            <div className="inline-block">
              <span
                className="text-fg-primary font-medium tracking-[1.5px] text-[11px] px-[14px] py-[5px] rounded-[20px]"
                style={{ background: 'rgba(108,63,245,0.08)' }}
              >
                TEKS ALIGNED • FREE TOOLS • REAL LAUNCHES
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-display font-extrabold leading-tight">
                <span className="block text-[56px] text-fg-dark">The Entrepreneur</span>
                <span className="block text-[56px] text-fg-primary">Survival Game</span>
                <span className="block text-[56px] text-fg-dark">for High School.</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-[18px] text-fg-mid leading-relaxed max-w-[520px]">
              30 modules. 4 arenas. Every student builds, pitches, and launches a real
              AI-powered product. TEKS-aligned. Free tools only. Built for Texas classrooms.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center bg-fg-primary text-white font-medium text-[16px] px-7 py-[14px] rounded-[10px] hover:opacity-90 transition-opacity"
              >
                Request a District Proposal
              </Link>
              <Link
                href="/the-game"
                className="inline-flex items-center justify-center border-2 border-fg-primary text-fg-primary font-medium text-[16px] px-7 py-[14px] rounded-[10px] hover:bg-fg-primary/5 transition-colors"
              >
                See How It Works
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
              {stats.map(({ number, label }, i) => (
                <div key={label} className="flex items-center gap-5">
                  <div className="text-center">
                    <p className="font-display font-bold text-[28px] text-fg-primary leading-none">{number}</p>
                    <p className="text-[13px] text-fg-mid mt-0.5">{label}</p>
                  </div>
                  {i < stats.length - 1 && (
                    <span className="text-fg-mid/30 text-xl select-none">·</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Game UI mockup (desktop only) */}
          <div className="hidden lg:flex justify-center">
            <div
              className="bg-white rounded-[20px] p-6 w-full max-w-sm shadow-xl"
              style={{
                border: '1px solid rgba(108,63,245,0.15)',
                transform: 'rotate(2deg)',
              }}
            >
              {/* Student header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-full bg-fg-primary flex items-center justify-center font-display font-bold text-white text-sm shrink-0">
                  JM
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-fg-dark text-sm">Jordan M.</p>
                  <p className="text-xs text-fg-mid">The Builder</p>
                </div>
                <span className="text-[11px] font-bold text-fg-teal bg-fg-teal/10 px-2.5 py-1 rounded-full">
                  Arena 2
                </span>
              </div>

              {/* Arena label */}
              <p className="text-xs font-semibold text-fg-mid mb-2">Arena 2 — Training Center</p>

              {/* XP bar */}
              <div className="mb-5">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-fg-mid font-medium">XP Progress</span>
                  <span className="font-bold text-fg-dark">2,450 / 4,300</span>
                </div>
                <div className="h-2.5 rounded-full bg-fg-lavender overflow-hidden">
                  <div className="h-full bg-fg-teal rounded-full" style={{ width: '57%' }} />
                </div>
              </div>

              {/* Today's mission */}
              <div
                className="rounded-xl p-4 mb-5"
                style={{ background: 'rgba(108,63,245,0.05)', border: '1px solid rgba(108,63,245,0.12)' }}
              >
                <p className="text-[10px] font-bold text-fg-primary uppercase tracking-wider mb-1">
                  Today's Mission
                </p>
                <p className="text-sm font-semibold text-fg-dark">Build Your First Prototype</p>
                <p className="text-xs text-fg-teal font-bold mt-1.5">+ 400 XP reward</p>
              </div>

              {/* Badge row */}
              <div>
                <p className="text-[10px] font-bold text-fg-mid uppercase tracking-wider mb-2">Badges Earned</p>
                <div className="flex gap-2">
                  {[
                    { color: 'bg-fg-teal',    label: 'P'  },
                    { color: 'bg-fg-primary', label: 'S'  },
                    { color: 'bg-fg-teal',    label: 'St' },
                    { color: 'bg-fg-primary', label: 'TS' },
                    { color: 'bg-fg-lavender text-fg-mid', label: '?' },
                    { color: 'bg-fg-lavender text-fg-mid', label: '?' },
                  ].map(({ color, label }, i) => (
                    <div
                      key={i}
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${color}`}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 2 — How the Game Works
// ─────────────────────────────────────────────
const ARENAS = [
  {
    num: '01',
    color: '#00D4AA',
    title: 'The Reaping',
    weeks: 'Weeks 1–4',
    tag: 'Foundation & Vision',
    desc: 'Students discover their entrepreneur type, identify a real problem, map their audience, and draft an MVP blueprint using AI research tools.',
  },
  {
    num: '02',
    color: '#6C3FF5',
    title: 'The Training Center',
    weeks: 'Weeks 5–9',
    tag: 'Build & Prototype',
    desc: 'Prompt engineering, data collection, first prototype build, user testing, and iteration. Real AI tools — all free.',
  },
  {
    num: '03',
    color: '#FF4D6D',
    title: 'The Arena',
    weeks: 'Weeks 10–13',
    tag: 'Scale & Refine',
    desc: 'Integration strategies, automation deep dives, performance optimization, and Tracker Jacker risk challenges that test resilience.',
  },
  {
    num: '04',
    color: '#FFD60A',
    title: 'The Victory Tour',
    weeks: 'Weeks 14–18',
    tag: 'Launch & Growth',
    desc: 'Marketing, pricing, soft launch, live feedback, refinements, and Full Launch Day — every student ships a real product.',
  },
]

function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-[40px] text-fg-dark">
            Four Arenas. One Real Product.
          </h2>
          <p className="text-[17px] text-fg-mid mt-4 max-w-xl mx-auto">
            A semester-long campaign where every module unlocks the next battle — and
            every student finishes with something real to show.
          </p>
        </div>

        {/* Arena cards 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARENAS.map(({ num, color, title, weeks, tag, desc }) => (
            <div
              key={num}
              className="rounded-[16px] p-7 bg-white"
              style={{
                borderLeft: `5px solid ${color}`,
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: `1px solid rgba(0,0,0,0.06)`,
                borderLeftColor: color,
                borderLeftWidth: '5px',
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p
                    className="font-display font-bold text-[13px] tracking-widest mb-1"
                    style={{ color }}
                  >
                    ARENA {num}
                  </p>
                  <h3 className="font-display font-bold text-[22px] text-fg-dark">
                    {title}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-[12px] text-fg-mid font-medium">{weeks}</p>
                  <p
                    className="text-[11px] font-bold mt-0.5"
                    style={{ color }}
                  >
                    {tag}
                  </p>
                </div>
              </div>
              <p className="text-[15px] text-fg-mid leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 3 — The Finish Line
// ─────────────────────────────────────────────
const OUTCOMES = [
  {
    num: '01',
    title: 'Build',
    desc: 'A working AI-powered product using free tools — no coding required.',
  },
  {
    num: '02',
    title: 'Pitch',
    desc: 'A structured pitch deck and presentation delivered to real stakeholders.',
  },
  {
    num: '03',
    title: 'Launch',
    desc: 'A live product with real users, a landing page, and market feedback.',
  },
  {
    num: '04',
    title: 'Keep',
    desc: 'Full ownership. Every student walks away with a product they built.',
  },
]

function FinishLine() {
  return (
    <section className="py-24 bg-fg-dark">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display font-bold text-[36px] text-white text-center mb-16">
          Every Student Crosses This Finish Line
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {OUTCOMES.map(({ num, title, desc }) => (
            <div key={num} className="space-y-3">
              <p className="font-display font-bold text-[32px] text-fg-teal leading-none">
                {num}
              </p>
              <p className="font-medium text-[18px] text-white">{title}</p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 4 — About Samantha
// ─────────────────────────────────────────────
const CREDENTIALS = [
  'CPD Certified AI Consultant',
  'PfISD Educator',
  'Published Author',
  'SDVOSB',
  'Service-Disabled Veteran',
]

function AboutSamantha() {
  return (
    <section className="py-24 bg-fg-bg">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Photo placeholder */}
          <div className="flex justify-center md:justify-start">
            <div
              className="w-[200px] h-[200px] rounded-full bg-fg-lavender flex items-center justify-center text-fg-primary font-display font-extrabold text-4xl shrink-0"
              style={{ border: '4px solid #6C3FF5' }}
            >
              SD
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-5">
            <div>
              <p
                className="text-[11px] font-bold tracking-[1.5px] text-fg-primary mb-2"
              >
                BUILT BY AN EDUCATOR
              </p>
              <h2 className="font-display font-bold text-[36px] text-fg-dark">
                Samantha Daniels
              </h2>
            </div>

            {/* Credential pills */}
            <div className="flex flex-wrap gap-2">
              {CREDENTIALS.map((c) => (
                <span
                  key={c}
                  className="text-[12px] font-medium text-fg-primary px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(108,63,245,0.08)' }}
                >
                  {c}
                </span>
              ))}
            </div>

            <p className="text-[15px] text-fg-mid leading-relaxed">
              Samantha Daniels is a Pflugerville ISD educator, CPD Certified AI Consultant,
              and founder of Daniels Legacy Group. She built The Founder Games to give every
              high school student — regardless of background — a real shot at entrepreneurship
              using the AI tools already available to them.
            </p>

            {/* Quote block */}
            <blockquote
              className="pl-5 text-[15px] text-fg-mid italic leading-relaxed"
              style={{ borderLeft: '4px solid #6C3FF5' }}
            >
              "Every student has a product inside them. This curriculum gives them the arena
              to build it, the tools to launch it, and the badge to prove they did."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 5 — Final CTA Banner
// ─────────────────────────────────────────────
function CTABanner() {
  return (
    <section
      className="py-24"
      style={{ background: 'linear-gradient(135deg, #6C3FF5 0%, #4A2FA0 100%)' }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
        <h2 className="font-display font-bold text-[36px] sm:text-[42px] text-white leading-tight">
          Ready to Bring The Founder Games to Your Students?
        </h2>
        <p className="text-[17px] text-white/70 max-w-xl mx-auto">
          TEKS-aligned. All free tools. Designed for Texas classrooms.
          Request a proposal and we'll customize it for your district.
        </p>
        <Link
          href="/pricing"
          className="inline-flex items-center justify-center bg-white text-fg-primary font-semibold text-[16px] px-8 py-4 rounded-[10px] hover:opacity-90 transition-opacity"
        >
          Request a District Proposal
        </Link>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function HomePage() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <FinishLine />
      <AboutSamantha />
      <CTABanner />
    </main>
  )
}
