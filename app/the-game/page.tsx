import Link from 'next/link'
import { MODULES, ARENA_META } from '@/lib/modules-data'

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
const ARENA_HEX: Record<number, string> = {
  1: '#00D4AA',
  2: '#6C3FF5',
  3: '#FF4D6D',
  4: '#FFD60A',
}

const ARENA_BG: Record<number, string> = {
  1: 'rgba(0,212,170,0.07)',
  2: 'rgba(108,63,245,0.07)',
  3: 'rgba(255,77,109,0.07)',
  4: 'rgba(255,214,10,0.07)',
}

const ARENA_FULL_NAMES: Record<number, string> = {
  1: 'The Reaping',
  2: 'Training Center',
  3: 'The Arena',
  4: 'Victory Tour',
}

const ARENA_WEEKS: Record<number, string> = {
  1: 'Weeks 1–4  ·  Modules 1–7',
  2: 'Weeks 5–9  ·  Modules 8–14',
  3: 'Weeks 10–13  ·  Modules 15–21',
  4: 'Weeks 14–18  ·  Modules 22–30',
}

const RISK_COLOR: Record<string, string> = {
  NONE:   '#A0A0B0',
  LOW:    '#00D4AA',
  MEDIUM: '#FFD60A',
  HIGH:   '#FF4D6D',
}

// ─────────────────────────────────────────────
// Section 1 — Hero
// ─────────────────────────────────────────────
function Hero() {
  return (
    <section className="bg-fg-dark py-24">
      <div className="max-w-5xl mx-auto px-6 text-center space-y-7">
        <span
          className="inline-block text-[11px] font-bold tracking-[2px] px-4 py-1.5 rounded-full"
          style={{ background: 'rgba(108,63,245,0.25)', color: '#A78BFF' }}
        >
          FULL CURRICULUM BREAKDOWN
        </span>

        <h1 className="font-display font-extrabold text-[52px] sm:text-[64px] text-white leading-tight">
          30 Modules.<br />
          <span style={{ color: '#6C3FF5' }}>One Real Product.</span>
        </h1>

        <p className="text-[18px] leading-relaxed max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
          The Founder Games is an 18-week semester curriculum where every student
          builds, tests, and launches a real AI-powered product — using only free tools,
          no coding required.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center bg-fg-primary text-white font-semibold text-[15px] px-7 py-[14px] rounded-[10px] hover:opacity-90 transition-opacity"
          >
            Request a Proposal
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center font-semibold text-[15px] px-7 py-[14px] rounded-[10px] hover:opacity-80 transition-opacity"
            style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
          >
            Student Login
          </Link>
        </div>

        {/* Quick stats */}
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 pt-6">
          {[
            { n: '30',   l: 'Modules'           },
            { n: '4',    l: 'Arenas'             },
            { n: '18',   l: 'Weeks'              },
            { n: '100%', l: 'Free Tools'         },
            { n: '10K',  l: 'Total XP Available' },
          ].map(({ n, l }) => (
            <div key={l} className="text-center">
              <p className="font-display font-bold text-[32px] text-fg-teal leading-none">{n}</p>
              <p className="text-[13px] mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 2 — How XP & Arenas Work
// ─────────────────────────────────────────────
function GameMechanics() {
  const mechanics = [
    {
      icon: '⚡',
      title: 'Earn XP',
      desc: 'Every approved module submission awards XP. Harder modules, bigger rewards — up to 1,000 XP for the final launch.',
    },
    {
      icon: '🏟',
      title: 'Advance Arenas',
      desc: 'Four arenas unlock as XP accumulates: Reaping → Training Center → Arena → Victory Tour. Each raises the stakes.',
    },
    {
      icon: '🏅',
      title: 'Collect Badges',
      desc: 'Each module awards a unique badge on teacher approval. Badges live in a public vault — shareable proof of work.',
    },
    {
      icon: '⚠️',
      title: 'Tracker Jacker Events',
      desc: 'Teachers launch surprise mid-class challenges. Students must adapt their product strategy on the spot — just like real founders.',
    },
    {
      icon: '🏘',
      title: 'District Competition',
      desc: 'Class codes organize students into Districts. Live leaderboards rank districts by total XP — creating healthy class rivalry.',
    },
    {
      icon: '🚀',
      title: 'Real Launch Day',
      desc: 'Module 28 is Full Launch Day — every student ships a live product. No simulations. No fake companies. Real users.',
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-[40px] text-fg-dark">
            Game Mechanics
          </h2>
          <p className="text-[17px] text-fg-mid mt-3 max-w-xl mx-auto">
            Every classroom decision — approve, revise, challenge — has game consequences.
            That's what makes founders pay attention.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mechanics.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="rounded-[16px] p-6 bg-fg-bg space-y-3"
              style={{ border: '1px solid rgba(108,63,245,0.10)' }}
            >
              <p className="text-[28px]">{icon}</p>
              <p className="font-display font-bold text-[18px] text-fg-dark">{title}</p>
              <p className="text-[14px] text-fg-mid leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 3 — Arena deep-dives with module list
// ─────────────────────────────────────────────
function ArenaSection({
  arenaNum,
  summary,
  outcome,
}: {
  arenaNum: number
  summary: string
  outcome: string
}) {
  const meta = ARENA_META.find((a) => a.number === arenaNum)!
  const mods = MODULES.filter((m) => m.arena === arenaNum)
  const color = ARENA_HEX[arenaNum]
  const bg    = ARENA_BG[arenaNum]

  return (
    <div
      className="rounded-[20px] overflow-hidden"
      style={{ border: `1px solid ${color}30` }}
    >
      {/* Arena header */}
      <div
        className="px-7 py-6"
        style={{ background: bg, borderBottom: `1px solid ${color}25` }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p
              className="font-display font-bold text-[11px] tracking-[2px] uppercase mb-1"
              style={{ color }}
            >
              Arena {arenaNum}
            </p>
            <h3 className="font-display font-bold text-[26px] text-fg-dark">
              {ARENA_FULL_NAMES[arenaNum]}
            </h3>
            <p className="text-[13px] text-fg-mid mt-1">{ARENA_WEEKS[arenaNum]}</p>
          </div>
          <div className="text-right">
            <p className="font-display font-bold text-[28px]" style={{ color }}>
              {meta.totalXp.toLocaleString()}
            </p>
            <p className="text-[12px] text-fg-mid">XP available</p>
          </div>
        </div>
        <p className="text-[15px] text-fg-mid leading-relaxed mt-4 max-w-2xl">{summary}</p>
        <div
          className="inline-block mt-4 px-4 py-2 rounded-[8px] text-[13px] font-semibold"
          style={{ background: `${color}18`, color }}
        >
          Arena outcome: {outcome}
        </div>
      </div>

      {/* Module list */}
      <div className="bg-white divide-y divide-fg-lavender">
        {mods.map((mod) => {
          const riskColor = RISK_COLOR[mod.tracker_jacker_risk] ?? '#A0A0B0'
          return (
            <div
              key={mod.id}
              className="flex items-center gap-4 px-7 py-4"
            >
              {/* Module number */}
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0"
                style={{ background: `${color}15`, color }}
              >
                {mod.id}
              </span>

              {/* Title */}
              <p className="flex-1 text-[14px] font-medium text-fg-dark">
                {mod.title}
              </p>

              {/* Badge name */}
              <span className="hidden sm:block text-[12px] text-fg-mid">
                🏅 {mod.badge_name}
              </span>

              {/* XP */}
              <span
                className="text-[12px] font-bold px-2.5 py-1 rounded-full shrink-0"
                style={{ background: `${color}12`, color }}
              >
                +{mod.xp_reward} XP
              </span>

              {/* TJ risk dot */}
              <span
                title={`Tracker Jacker risk: ${mod.tracker_jacker_risk}`}
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: riskColor }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

function CurriculumBreakdown() {
  const arenas: Array<{ num: number; summary: string; outcome: string }> = [
    {
      num: 1,
      summary:
        'Students enter the game with a blank slate. They discover their entrepreneur type, identify a real-world problem worth solving, map their target customer, explore the AI tool landscape, set measurable goals, and draft their first MVP blueprint — all before writing a line of code or spending a dollar.',
      outcome: 'A validated business idea with a defined audience and MVP plan',
    },
    {
      num: 2,
      summary:
        'The real build begins. Students learn to engineer effective AI prompts, collect and analyze data, prototype their first working product, run live user tests, iterate based on feedback, and confront the ethical implications of the AI they\'re deploying. This is where ideas become real things.',
      outcome: 'A tested prototype with documented user feedback and an iteration plan',
    },
    {
      num: 3,
      summary:
        'With a working prototype in hand, students learn how to grow it. They explore scaling strategies, integrate third-party tools, automate workflows, optimize performance, and tackle security considerations. Tracker Jacker events are most frequent here — keeping founders adaptable under pressure.',
      outcome: 'A production-ready product with documented integrations and performance benchmarks',
    },
    {
      num: 4,
      summary:
        'The final push to market. Students craft a marketing strategy, set a pricing model, prepare their launch campaign, do a soft launch with real users, gather structured feedback, make final refinements, and then — on Module 28 — ship it publicly. Module 30 closes with a legacy statement and future roadmap.',
      outcome: 'A live product with real users, an NPS score, and a public vault entry',
    },
  ]

  return (
    <section className="py-24 bg-fg-bg">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-[40px] text-fg-dark">
            The Full Curriculum
          </h2>
          <p className="text-[17px] text-fg-mid mt-3 max-w-xl mx-auto">
            Every module, every badge, every XP reward — in order.
            Colored dots indicate Tracker Jacker risk level.
          </p>

          {/* TJ legend */}
          <div className="flex flex-wrap justify-center gap-5 mt-5 text-[12px] text-fg-mid">
            {[
              { label: 'No risk',  color: '#A0A0B0' },
              { label: 'Low',      color: '#00D4AA' },
              { label: 'Medium',   color: '#FFD60A' },
              { label: 'High',     color: '#FF4D6D' },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: color }} />
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {arenas.map(({ num, summary, outcome }) => (
            <ArenaSection key={num} arenaNum={num} summary={summary} outcome={outcome} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 4 — What students actually build
// ─────────────────────────────────────────────
function WhatTheyBuild() {
  const examples = [
    {
      type: 'AI Chatbot',
      desc: 'A Botpress or Voiceflow agent that answers questions for a small business, nonprofit, or student organization.',
      tools: 'Botpress · Voiceflow · ChatGPT',
    },
    {
      type: 'Automation Tool',
      desc: 'A Make or Zapier workflow that solves a real operational problem — scheduling, invoicing, intake, or follow-up.',
      tools: 'Make · Zapier · Google Workspace',
    },
    {
      type: 'Landing Page Product',
      desc: 'A Carrd or Notion-powered site with a real offer, waitlist, and payment link — a complete micro-business.',
      tools: 'Carrd · Gumroad · Notion',
    },
    {
      type: 'Data Dashboard',
      desc: 'A Glide or Airtable app that surfaces insights from real data — for a team, community, or local organization.',
      tools: 'Glide · Airtable · Google Sheets',
    },
    {
      type: 'AI Content System',
      desc: 'A repeatable workflow using AI to generate, schedule, and distribute content for a real brand or cause.',
      tools: 'Claude · Canva · Buffer',
    },
    {
      type: 'No-Code App',
      desc: 'A functional mobile or web app built entirely without writing a single line of code — real UX, real users.',
      tools: 'Glide · Bubble · Softr',
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-[40px] text-fg-dark">
            What Students Actually Build
          </h2>
          <p className="text-[17px] text-fg-mid mt-3 max-w-xl mx-auto">
            No presentations about businesses. No fake companies.
            Students pick a product type and ship it by Module 28.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {examples.map(({ type, desc, tools }) => (
            <div
              key={type}
              className="rounded-[16px] p-6 space-y-3"
              style={{
                border: '1px solid rgba(108,63,245,0.12)',
                background: '#FDFCFF',
              }}
            >
              <p className="font-display font-bold text-[17px] text-fg-dark">{type}</p>
              <p className="text-[14px] text-fg-mid leading-relaxed">{desc}</p>
              <p className="text-[12px] font-medium text-fg-primary">{tools}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 5 — Teacher toolkit
// ─────────────────────────────────────────────
function TeacherTools() {
  const features = [
    {
      title: 'Approval Dashboard',
      desc: 'Review each student\'s module submission, approve for XP + badge, or send back with written feedback.',
    },
    {
      title: 'Tracker Jacker Launcher',
      desc: 'Mid-class surprise challenges push a live notification to every student in your district. They must adapt — right now.',
    },
    {
      title: 'District Standings',
      desc: 'Organize students into named districts. Live XP rankings drive healthy competition between class groups.',
    },
    {
      title: 'Progress Monitoring',
      desc: 'Searchable, sortable class table shows last active date, submission status, and students who need support.',
    },
    {
      title: 'Automated Emails',
      desc: 'Students get approval and revision emails automatically. No manual follow-up — the system handles it.',
    },
    {
      title: 'Public Vault',
      desc: 'Every student gets a shareable profile URL with their badges, reflections, and product summary.',
    },
  ]

  return (
    <section className="py-24 bg-fg-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[11px] font-bold tracking-[2px] text-fg-teal mb-3 uppercase">
            FOR EDUCATORS
          </p>
          <h2 className="font-display font-bold text-[40px] text-white">
            Teacher Toolkit
          </h2>
          <p className="text-[17px] mt-3 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Everything a teacher needs to run the game — built into a
            single dashboard, no third-party tools required.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ title, desc }) => (
            <div
              key={title}
              className="rounded-[16px] p-6 space-y-2"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <p className="font-display font-bold text-[16px] text-white">{title}</p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 6 — TEKS alignment callout
// ─────────────────────────────────────────────
function TEKSAlignment() {
  const standards = [
    { code: '§118.42',  label: 'Principles of Information Technology' },
    { code: '§118.44',  label: 'Digital Communications in the 21st Century' },
    { code: '§119.47',  label: 'Practicum in Information Technology' },
    { code: 'Business', label: 'Entrepreneurship Standards' },
  ]

  return (
    <section className="py-20 bg-fg-bg">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <p className="text-[11px] font-bold tracking-[2px] text-fg-primary uppercase">
              Standards Aligned
            </p>
            <h2 className="font-display font-bold text-[36px] text-fg-dark">
              Built for Texas.<br />TEKS From Day One.
            </h2>
            <p className="text-[15px] text-fg-mid leading-relaxed">
              The Founder Games was designed by a PfISD educator with TEKS
              alignment baked into the curriculum structure — not retrofitted.
              Every module maps to at least one standard.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center bg-fg-primary text-white font-semibold text-[14px] px-6 py-3 rounded-[10px] hover:opacity-90 transition-opacity"
            >
              Get TEKS Alignment Guide →
            </Link>
          </div>

          <div className="space-y-3">
            {standards.map(({ code, label }) => (
              <div
                key={code}
                className="flex items-center gap-4 rounded-[12px] px-5 py-4 bg-white"
                style={{ border: '1px solid rgba(108,63,245,0.12)' }}
              >
                <span
                  className="text-[12px] font-bold px-3 py-1.5 rounded-[8px] shrink-0"
                  style={{ background: 'rgba(108,63,245,0.08)', color: '#6C3FF5' }}
                >
                  {code}
                </span>
                <span className="text-[14px] font-medium text-fg-dark">{label}</span>
                <span className="ml-auto text-fg-teal text-[18px]">✓</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Section 7 — Final CTA
// ─────────────────────────────────────────────
function CTA() {
  return (
    <section
      className="py-24"
      style={{ background: 'linear-gradient(135deg, #6C3FF5 0%, #4A2FA0 100%)' }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
        <h2 className="font-display font-bold text-[40px] text-white">
          Ready to Run the Game?
        </h2>
        <p className="text-[17px] text-white/70 max-w-xl mx-auto">
          One semester. Thirty modules. Every student ships a real product.
          Request a proposal and we'll customize it for your district.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center bg-white text-fg-primary font-semibold text-[16px] px-8 py-4 rounded-[10px] hover:opacity-90 transition-opacity"
          >
            Request a District Proposal
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center font-semibold text-[16px] px-8 py-4 rounded-[10px] hover:opacity-80 transition-opacity"
            style={{ background: 'rgba(255,255,255,0.12)', color: '#fff' }}
          >
            I'm a Student →
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function TheGamePage() {
  return (
    <main>
      <Hero />
      <GameMechanics />
      <CurriculumBreakdown />
      <WhatTheyBuild />
      <TeacherTools />
      <TEKSAlignment />
      <CTA />
    </main>
  )
}
