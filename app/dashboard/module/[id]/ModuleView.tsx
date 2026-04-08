'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, CheckCircle, ExternalLink, AlertTriangle,
  BookOpen, ListChecks, Swords, Wrench, ArrowLeft, X,
} from 'lucide-react'
import type { Module } from '@/lib/database.types'
import type { ModuleContent } from '@/lib/module-content'
import XPCelebration from '@/components/XPCelebration'

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type Submission = {
  id: string
  status: string
  submission_url: string
  reflection: string
} | null

type Props = {
  mod: Module
  content: ModuleContent
  userId: string
  existing: Submission
  arenaColor: string
  arenaLabel: string
}

// ─────────────────────────────────────────────
// Tracker Jacker challenges
// ─────────────────────────────────────────────
const TJ_CHALLENGES = [
  'Your top competitor just launched the same product. How do you differentiate? Address this in your submission.',
  'A user just said they would never pay for your product. What do you do? Pivot or defend — explain in your reflection.',
  'You lost access to your main tool. Find a free alternative in 10 minutes. Document what you found and why it works.',
  'Your target audience just shifted. Pivot your niche statement and explain the new direction in your reflection.',
  'A journalist wants to cover your product. Write your 2-sentence pitch and include it in your submission.',
]

// ─────────────────────────────────────────────
// Risk pill styles
// ─────────────────────────────────────────────
const RISK_PILL: Record<string, { bg: string; color: string; label: string }> = {
  NONE:   { bg: '#E0FFF9', color: '#00A896', label: 'No Risk'     },
  LOW:    { bg: '#E0FFF9', color: '#00A896', label: 'Low Risk'    },
  MEDIUM: { bg: '#FFF8E0', color: '#B38600', label: 'Medium Risk' },
  HIGH:   { bg: '#FFE5EA', color: '#CC1F3A', label: 'High Risk'   },
}

// ─────────────────────────────────────────────
// Accordion section wrapper
// ─────────────────────────────────────────────
function Section({
  id, title, icon: Icon, isOpen, onToggle, children,
}: {
  id: string
  title: string
  icon: React.ElementType
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div
      className="bg-white rounded-[16px] overflow-hidden"
      style={{
        border: '1px solid rgba(108,63,245,0.10)',
        borderLeft: isOpen ? '4px solid #6C3FF5' : '4px solid transparent',
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-fg-bg transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon size={17} className="text-fg-primary shrink-0" />
          <span className="font-display font-bold text-[16px] text-fg-dark">{title}</span>
        </div>
        <ChevronDown
          size={18}
          className="text-fg-mid transition-transform duration-200 shrink-0"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>
      {isOpen && (
        <div className="px-5 pb-6 border-t border-fg-lavender">
          {children}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────
export default function ModuleView({
  mod, content, userId, existing, arenaColor, arenaLabel,
}: Props) {
  const [openSection, setOpenSection] = useState('concept')
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())
  const [tjChallenge, setTjChallenge] = useState<string | null>(null)
  const [tjDismissed, setTjDismissed] = useState(false)

  // Submission state
  const [reflection, setReflection] = useState(existing?.reflection ?? '')
  const [url, setUrl] = useState(existing?.submission_url ?? '')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitted, setSubmitted] = useState(
    existing?.status === 'pending' || existing?.status === 'approved'
  )
  const [pendingXp, setPendingXp] = useState(0)
  const [earnedBadge, setEarnedBadge] = useState('')
  const [showCelebration, setShowCelebration] = useState(false)

  // Random Tracker Jacker: 30% chance on mount for HIGH-risk modules.
  // Only fires if no teacher-launched TJ is currently active (checked via API).
  useEffect(() => {
    if (mod.tracker_jacker_risk !== 'HIGH' || existing) return
    if (Math.random() >= 0.3) return

    fetch('/api/check-tracker-jacker', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        // Skip random roll if teacher already launched one
        if (data.active) return
        const challenge = TJ_CHALLENGES[Math.floor(Math.random() * TJ_CHALLENGES.length)]
        setTjChallenge(challenge)
      })
      .catch(() => {
        // If API unavailable, still show random TJ
        const challenge = TJ_CHALLENGES[Math.floor(Math.random() * TJ_CHALLENGES.length)]
        setTjChallenge(challenge)
      })
  }, [mod.tracker_jacker_risk, existing]) // eslint-disable-line

  function toggleStep(idx: number) {
    setCompletedSteps((prev) => {
      const next = new Set(prev)
      next.has(idx) ? next.delete(idx) : next.add(idx)
      return next
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!reflection.trim()) { setSubmitError('Reflection is required.'); return }
    if (reflection.trim().split(/\s+/).length < 10) {
      setSubmitError('Please write at least 3 sentences in your reflection.')
      return
    }

    setSubmitting(true)
    setSubmitError('')

    const res = await fetch('/api/submit-module', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ moduleId: mod.id, submissionUrl: url, reflection }),
    })

    const data = await res.json()

    if (!res.ok) {
      setSubmitError(data.error ?? 'Submission failed.')
      setSubmitting(false)
      return
    }

    setPendingXp(data.pendingXp)
    setEarnedBadge(data.badgeName)
    setSubmitted(true)
    setShowCelebration(true)
    setSubmitting(false)
  }

  const isApproved = existing?.status === 'approved'
  const riskPill = RISK_PILL[mod.tracker_jacker_risk]
  const stepsCompleted = completedSteps.size

  const inputCls = 'w-full rounded-[10px] border border-[#E0D8FF] px-4 py-3 text-[15px] text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:border-fg-primary transition-colors'

  return (
    <div className="relative">

      {/* ── HEADER BAND ── */}
      <div
        className="px-6 py-4"
        style={{ background: arenaColor }}
      >
        <p className="text-[11px] font-bold text-white/70 uppercase tracking-[2px] mb-0.5">
          MODULE {mod.id} · {arenaLabel}
        </p>
        <h1 className="font-display font-bold text-[24px] text-white leading-tight">
          {mod.title}
        </h1>
        <p className="text-[13px] text-white/80 mt-1">
          +{mod.xp_reward} XP · {mod.badge_name} Badge
        </p>
      </div>

      {/* ── TRACKER JACKER ALERT ── */}
      <AnimatePresence>
        {tjChallenge && !tjDismissed && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-20 right-4 z-50 w-[340px] rounded-[14px] overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3 flex items-center justify-between" style={{ background: '#FF4D6D' }}>
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-white" />
                <p className="font-display font-bold text-[13px] text-white uppercase tracking-widest">
                  Tracker Jacker Alert
                </p>
              </div>
              <button onClick={() => setTjDismissed(true)} className="text-white/70 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="bg-white px-5 py-4">
              <p className="text-[14px] text-fg-dark leading-relaxed">{tjChallenge}</p>
              <p className="text-[12px] text-fg-mid mt-2 font-medium">
                Address this challenge in your submission reflection.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-6 py-6 space-y-4 pb-48 md:pb-6">

        {/* ── INFO PILLS ── */}
        <div className="flex flex-wrap gap-2">
          <span className="text-[12px] font-semibold px-3 py-1.5 rounded-full bg-fg-lavender text-fg-mid">
            ⏱ 60–90 min
          </span>
          <span
            className="text-[12px] font-semibold px-3 py-1.5 rounded-full"
            style={{ background: '#E0FFF9', color: '#00A896' }}
          >
            +{mod.xp_reward} XP
          </span>
          <span className="text-[12px] font-semibold px-3 py-1.5 rounded-full bg-fg-lavender text-fg-mid">
            Arena {mod.arena}
          </span>
          <span
            className="text-[12px] font-semibold px-3 py-1.5 rounded-full"
            style={{ background: riskPill.bg, color: riskPill.color }}
          >
            TJ {riskPill.label}
          </span>
          <span className="text-[12px] font-semibold px-3 py-1.5 rounded-full bg-fg-lavender text-fg-mid">
            🏅 {mod.badge_name}
          </span>
        </div>

        {/* ── SECTION 1: The Concept ── */}
        <Section
          id="concept"
          title="The Concept"
          icon={BookOpen}
          isOpen={openSection === 'concept'}
          onToggle={() => setOpenSection(openSection === 'concept' ? '' : 'concept')}
        >
          <div className="pt-4 space-y-5">
            <p className="text-[16px] text-fg-dark leading-relaxed whitespace-pre-wrap">
              {content.concept}
            </p>

            {/* Why This Matters */}
            <div
              className="rounded-[12px] p-5"
              style={{ background: '#E0FFF9', borderLeft: '4px solid #00D4AA' }}
            >
              <p className="font-display font-bold text-[14px] text-fg-dark mb-2 uppercase tracking-wide">
                Why This Matters
              </p>
              <p className="text-[15px] text-fg-dark leading-relaxed whitespace-pre-wrap">
                {content.whyItMatters}
              </p>
            </div>

            {/* Real-World Connection */}
            <div
              className="rounded-[12px] p-5"
              style={{ background: '#F0ECFF', borderLeft: '4px solid #6C3FF5' }}
            >
              <p className="font-display font-bold text-[14px] text-fg-primary mb-2 uppercase tracking-wide">
                Real-World Connection
              </p>
              <p className="text-[15px] text-fg-dark leading-relaxed whitespace-pre-wrap">
                {content.realWorldExample}
              </p>
            </div>
          </div>
        </Section>

        {/* ── SECTION 2: Step-by-Step Lesson ── */}
        <Section
          id="steps"
          title="Step-by-Step Lesson"
          icon={ListChecks}
          isOpen={openSection === 'steps'}
          onToggle={() => setOpenSection(openSection === 'steps' ? '' : 'steps')}
        >
          <div className="pt-4 space-y-4">
            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-[12px] text-fg-mid mb-1.5">
                <span>Step progress</span>
                <span className="font-semibold">{stepsCompleted}/{content.steps.length}</span>
              </div>
              <div className="h-2 rounded-full bg-fg-lavender overflow-hidden">
                <div
                  className="h-full rounded-full bg-fg-teal transition-all duration-500"
                  style={{ width: `${(stepsCompleted / content.steps.length) * 100}%` }}
                />
              </div>
            </div>

            {content.steps.map((step, i) => {
              const done = completedSteps.has(i)
              return (
                <div
                  key={i}
                  className="rounded-[12px] p-4 transition-colors"
                  style={{
                    background: done ? '#F0FFF8' : '#F8F5FF',
                    border: done ? '1px solid rgba(0,212,170,0.3)' : '1px solid rgba(108,63,245,0.08)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    {/* Step circle */}
                    <button
                      onClick={() => toggleStep(i)}
                      className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold transition-colors mt-0.5"
                      style={{
                        background: done ? '#00D4AA' : '#6C3FF5',
                        color: '#fff',
                      }}
                    >
                      {done ? <CheckCircle size={15} /> : i + 1}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-[15px] text-fg-dark">{step.title}</p>
                        <span className="text-[11px] text-fg-mid bg-white px-2 py-0.5 rounded-full border border-fg-lavender">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-[14px] text-fg-mid leading-relaxed whitespace-pre-wrap">
                        {step.content}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Section>

        {/* ── SECTION 3: Game Mission ── */}
        <Section
          id="mission"
          title="Game Mission"
          icon={Swords}
          isOpen={openSection === 'mission'}
          onToggle={() => setOpenSection(openSection === 'mission' ? '' : 'mission')}
        >
          <div className="pt-4 space-y-4">
            <h3 className="font-display font-bold text-[20px] text-fg-dark">
              {content.gameMission.title}
            </h3>
            <p className="text-[15px] text-fg-dark leading-relaxed">
              {content.gameMission.description}
            </p>
            <div
              className="rounded-[12px] p-5"
              style={{ background: '#FFFBE0', borderLeft: '4px solid #FFD60A' }}
            >
              <p className="font-bold text-[12px] text-amber-700 uppercase tracking-widest mb-2">
                Win Condition
              </p>
              <p className="text-[15px] text-fg-dark leading-relaxed">
                {content.gameMission.winCondition}
              </p>
            </div>
          </div>
        </Section>

        {/* ── SECTION 4: Free Tools ── */}
        <Section
          id="tools"
          title="Free Tools"
          icon={Wrench}
          isOpen={openSection === 'tools'}
          onToggle={() => setOpenSection(openSection === 'tools' ? '' : 'tools')}
        >
          <div className="pt-4 space-y-3">
            {content.freeTools.map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-[12px] bg-fg-bg border border-fg-lavender hover:border-fg-primary hover:shadow-sm transition-all group"
              >
                <ExternalLink size={16} className="text-fg-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[14px] text-fg-dark group-hover:text-fg-primary transition-colors">
                    {tool.name}
                  </p>
                  <p className="text-[13px] text-fg-mid truncate">{tool.description}</p>
                </div>
                <ExternalLink size={13} className="text-fg-mid group-hover:text-fg-primary transition-colors shrink-0" />
              </a>
            ))}
          </div>
        </Section>

        {/* ── SUBMISSION PANEL — desktop inline ── */}
        <div className="hidden md:block">
          <SubmissionPanel
            content={content}
            mod={mod}
            isApproved={isApproved}
            existing={existing}
            submitted={submitted}
            pendingXp={pendingXp}
            earnedBadge={earnedBadge}
            reflection={reflection}
            url={url}
            setReflection={setReflection}
            setUrl={setUrl}
            submitting={submitting}
            submitError={submitError}
            onSubmit={handleSubmit}
            inputCls={inputCls}
          />
        </div>

      </div>

      {/* ── SUBMISSION PANEL — mobile sticky ── */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white px-4 py-4 max-h-[60vh] overflow-y-auto"
        style={{ boxShadow: '0 -4px 24px rgba(0,0,0,0.10)' }}
      >
        <SubmissionPanel
          content={content}
          mod={mod}
          isApproved={isApproved}
          existing={existing}
          submitted={submitted}
          pendingXp={pendingXp}
          earnedBadge={earnedBadge}
          reflection={reflection}
          url={url}
          setReflection={setReflection}
          setUrl={setUrl}
          submitting={submitting}
          submitError={submitError}
          onSubmit={handleSubmit}
          inputCls={inputCls}
        />
      </div>

      {/* ── XP CELEBRATION OVERLAY ── */}
      {showCelebration && (
        <XPCelebration
          xp={pendingXp || mod.xp_reward}
          badgeName={earnedBadge || mod.badge_name}
          onDismiss={() => setShowCelebration(false)}
        />
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// Submission Panel (shared between desktop/mobile)
// ─────────────────────────────────────────────
type PanelProps = {
  content: ModuleContent
  mod: Module
  isApproved: boolean
  existing: Submission
  submitted: boolean
  pendingXp: number
  earnedBadge: string
  reflection: string
  url: string
  setReflection: (v: string) => void
  setUrl: (v: string) => void
  submitting: boolean
  submitError: string
  onSubmit: (e: React.FormEvent) => void
  inputCls: string
}

function SubmissionPanel({
  content, mod, isApproved, existing, submitted, pendingXp, earnedBadge,
  reflection, url, setReflection, setUrl, submitting, submitError, onSubmit, inputCls,
}: PanelProps) {

  // Post-submit success state (shown after XPCelebration overlay dismisses)
  if (submitted && !isApproved) {
    return (
      <div className="bg-white rounded-[16px] border border-fg-lavender p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ background: 'rgba(0,212,170,0.12)' }}
          >
            <CheckCircle size={20} style={{ color: '#00D4AA' }} />
          </div>
          <div>
            <p className="font-display font-bold text-[18px] text-fg-dark">Mission Submitted!</p>
            <p className="text-[13px] text-fg-mid">
              +{pendingXp || mod.xp_reward} XP · {earnedBadge || mod.badge_name} badge pending approval
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-2 text-[12px] font-semibold px-4 py-2.5 rounded-xl"
          style={{ background: '#FFF8E0', color: '#B38600' }}
        >
          ⏳ Your teacher will review and award XP shortly.
        </div>

        <Link
          href="/dashboard"
          className="block w-full text-center bg-fg-primary text-white font-semibold rounded-[10px] py-3 text-[15px] hover:opacity-90 transition-opacity"
        >
          Return to Dashboard
        </Link>
      </div>
    )
  }

  // Already approved
  if (isApproved) {
    return (
      <div
        className="rounded-[16px] p-5 flex items-center gap-4"
        style={{ background: '#E0FFF9', border: '1px solid rgba(0,212,170,0.3)' }}
      >
        <CheckCircle size={28} style={{ color: '#00D4AA', flexShrink: 0 }} />
        <div>
          <p className="font-display font-bold text-[18px] text-fg-dark">Mission Complete!</p>
          <p className="text-[14px] text-fg-mid">
            You earned {mod.xp_reward} XP and the {mod.badge_name} badge.
          </p>
        </div>
        <Link href="/dashboard" className="ml-auto text-[13px] font-semibold text-fg-primary hover:underline shrink-0">
          Dashboard →
        </Link>
      </div>
    )
  }

  // Submission form
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <p className="font-display font-bold text-[17px] text-fg-dark mb-1">Submit Your Mission</p>
        <p className="text-[14px] font-medium text-fg-primary italic">
          "{content.reflectionQuestion}"
        </p>
      </div>

      <div>
        <label className="block text-[13px] font-semibold text-fg-dark mb-1.5">
          Reflection <span className="font-normal text-fg-mid">(min 3 sentences)</span>
        </label>
        <textarea
          required
          rows={5}
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Answer the reflection question above. Be specific — what did you build, what did you learn, what would you do differently?"
          className={`${inputCls} resize-none`}
        />
      </div>

      <div>
        <label className="block text-[13px] font-semibold text-fg-dark mb-1.5">
          Link to Your Work
          <span className="font-normal text-fg-mid ml-1">(Google Doc, Canva, website, etc.)</span>
        </label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://docs.google.com/..."
          className={inputCls}
        />
      </div>

      {submitError && (
        <p className="text-fg-red text-[13px] bg-fg-red/10 rounded-xl px-4 py-3">{submitError}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 text-white font-semibold text-[15px] rounded-[10px] py-4 hover:opacity-90 transition-opacity disabled:opacity-50"
        style={{ background: '#6C3FF5' }}
      >
        {submitting ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Submitting…
          </>
        ) : (
          `Submit Mission + Claim ${mod.xp_reward} XP`
        )}
      </button>
    </form>
  )
}
