'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Lightbulb, Zap, BookOpen, Hammer, Eye, Loader2,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────
const FOUNDER_TYPES = [
  {
    id: 'The Innovator',
    icon: Lightbulb,
    color: '#6C3FF5',
    bg: 'rgba(108,63,245,0.08)',
    desc: 'You see solutions before others see problems. Your ideas challenge the status quo.',
  },
  {
    id: 'The Hustler',
    icon: Zap,
    color: '#FF4D6D',
    bg: 'rgba(255,77,109,0.08)',
    desc: 'You move fast and get things done no matter what. Execution is your superpower.',
  },
  {
    id: 'The Researcher',
    icon: BookOpen,
    color: '#00D4AA',
    bg: 'rgba(0,212,170,0.08)',
    desc: 'You dig deep before you build. Data and insight are your foundation.',
  },
  {
    id: 'The Builder',
    icon: Hammer,
    color: '#FFD60A',
    bg: 'rgba(255,214,10,0.10)',
    desc: 'Your hands get busy before anyone else\'s. You learn by making things.',
  },
  {
    id: 'The Visionary',
    icon: Eye,
    color: '#4A2FA0',
    bg: 'rgba(74,47,160,0.08)',
    desc: 'You see the future so clearly it feels like memory. You inspire others to follow.',
  },
]

// ─────────────────────────────────────────────
// Step indicator
// ─────────────────────────────────────────────
function StepDots({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="rounded-full transition-all duration-300"
          style={{
            width: n === current ? 24 : 8,
            height: 8,
            background: n === current ? '#6C3FF5' : 'rgba(108,63,245,0.2)',
          }}
        />
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────
// Slide variants
// ─────────────────────────────────────────────
const slide = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -16 },
  transition: { duration: 0.35 },
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function OnboardingPage() {
  const router = useRouter()
  const supabase = createClient()

  const [step, setStep] = useState(1)
  const [studentName, setStudentName] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [motto, setMotto] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Fetch student name on mount
  useState(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) { router.push('/login'); return }
      supabase
        .from('students')
        .select('name')
        .eq('id', user.id)
        .single()
        .then(({ data }) => {
          if (data) setStudentName(data.name.split(' ')[0])
        })
    })
  })

  async function finish() {
    if (!motto.trim()) { setError('Write your motto to continue.'); return }
    setSaving(true)
    setError('')

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { error } = await supabase
      .from('students')
      .update({ founder_type: selectedType, founder_motto: motto.trim() })
      .eq('id', user.id)

    if (error) { setError(error.message); setSaving(false); return }

    router.push('/dashboard')
    router.refresh()
  }

  const btnCls = 'w-full bg-fg-primary text-white font-medium text-[16px] rounded-[10px] py-[14px] hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2'

  return (
    <div className="min-h-screen bg-fg-bg flex items-center justify-center px-4 py-16">
      <div
        className="w-full max-w-lg bg-white p-10"
        style={{ borderRadius: '20px', border: '1px solid rgba(108,63,245,0.15)' }}
      >
        <StepDots current={step} />

        <AnimatePresence mode="wait">

          {/* ── STEP 1: Welcome ── */}
          {step === 1 && (
            <motion.div key="step1" {...slide} className="space-y-6 text-center">
              <div>
                <p className="text-[13px] font-semibold text-fg-primary tracking-widest uppercase mb-3">
                  Step 1 of 3
                </p>
                <h1 className="font-display font-bold text-[32px] text-fg-dark leading-tight">
                  Welcome{studentName ? `, ${studentName}` : ''}!
                </h1>
              </div>

              <div className="space-y-4 text-left">
                <p className="text-[15px] text-fg-mid leading-relaxed">
                  You've just entered <strong className="text-fg-dark">The Founder Games</strong> —
                  a real-world entrepreneurship challenge where you'll build, pitch, and launch
                  an actual AI-powered product before the semester ends.
                </p>
                <div className="space-y-3">
                  {[
                    '⚔️  30 missions across 4 battle arenas',
                    '🏅  Earn XP and badges for every submission',
                    '🚀  End with a real product you built yourself',
                    '🏆  Compete on the class leaderboard',
                  ].map((line) => (
                    <p key={line} className="text-[14px] text-fg-mid">{line}</p>
                  ))}
                </div>
                <p className="text-[14px] font-medium text-fg-dark">
                  The game starts now. Let's find out who you are as a founder.
                </p>
              </div>

              <button className={btnCls} onClick={() => setStep(2)}>
                I am ready. Let me in.
              </button>
            </motion.div>
          )}

          {/* ── STEP 2: Founder Type ── */}
          {step === 2 && (
            <motion.div key="step2" {...slide} className="space-y-6">
              <div className="text-center">
                <p className="text-[13px] font-semibold text-fg-primary tracking-widest uppercase mb-3">
                  Step 2 of 3
                </p>
                <h2 className="font-display font-bold text-[28px] text-fg-dark">
                  Choose Your Founder Type
                </h2>
                <p className="text-[14px] text-fg-mid mt-2">
                  This shapes how you approach every mission.
                </p>
              </div>

              {/* 2-2-1 grid */}
              <div className="grid grid-cols-2 gap-3">
                {FOUNDER_TYPES.slice(0, 4).map(({ id, icon: Icon, color, bg, desc }) => {
                  const selected = selectedType === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedType(id)}
                      className="text-left rounded-[12px] p-4 transition-all"
                      style={{
                        border: selected ? `2px solid #6C3FF5` : '2px solid transparent',
                        background: selected ? '#F0ECFF' : '#F8F5FF',
                        outline: 'none',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center mb-2"
                        style={{ background: bg }}
                      >
                        <Icon size={18} style={{ color }} />
                      </div>
                      <p className="font-semibold text-[14px] text-fg-dark">{id}</p>
                      <p className="text-[12px] text-fg-mid mt-1 leading-snug">{desc}</p>
                    </button>
                  )
                })}
              </div>
              {/* 5th card centered */}
              <div className="flex justify-center">
                {FOUNDER_TYPES.slice(4).map(({ id, icon: Icon, color, bg, desc }) => {
                  const selected = selectedType === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedType(id)}
                      className="text-left rounded-[12px] p-4 transition-all w-1/2"
                      style={{
                        border: selected ? `2px solid #6C3FF5` : '2px solid transparent',
                        background: selected ? '#F0ECFF' : '#F8F5FF',
                        outline: 'none',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center mb-2"
                        style={{ background: bg }}
                      >
                        <Icon size={18} style={{ color }} />
                      </div>
                      <p className="font-semibold text-[14px] text-fg-dark">{id}</p>
                      <p className="text-[12px] text-fg-mid mt-1 leading-snug">{desc}</p>
                    </button>
                  )
                })}
              </div>

              <button
                className={btnCls}
                disabled={!selectedType}
                onClick={() => setStep(3)}
              >
                This is me. Continue.
              </button>
            </motion.div>
          )}

          {/* ── STEP 3: Motto ── */}
          {step === 3 && (
            <motion.div key="step3" {...slide} className="space-y-6">
              <div className="text-center">
                <p className="text-[13px] font-semibold text-fg-primary tracking-widest uppercase mb-3">
                  Step 3 of 3
                </p>
                <h2 className="font-display font-bold text-[28px] text-fg-dark">
                  Write Your Founder Motto
                </h2>
                <p className="text-[14px] text-fg-mid mt-2">
                  In one sentence, describe how you face challenges.
                </p>
              </div>

              <div>
                <div
                  className="bg-fg-lavender/40 rounded-[12px] p-4 mb-3"
                >
                  <p className="text-[13px] font-semibold text-fg-primary mb-1">
                    {selectedType}
                  </p>
                  <p className="text-[13px] text-fg-mid">
                    {FOUNDER_TYPES.find((f) => f.id === selectedType)?.desc}
                  </p>
                </div>

                <textarea
                  rows={4}
                  maxLength={100}
                  value={motto}
                  onChange={(e) => { setMotto(e.target.value); setError('') }}
                  placeholder="e.g. I build until it works, no matter what."
                  className="w-full rounded-[10px] border border-[#E0D8FF] px-4 py-3 text-[15px] text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:border-fg-primary transition-colors resize-none"
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[12px] text-fg-mid">Make it yours.</span>
                  <span
                    className={`text-[12px] font-medium ${motto.length >= 90 ? 'text-fg-red' : 'text-fg-mid'}`}
                  >
                    {motto.length}/100
                  </span>
                </div>
              </div>

              {error && (
                <p className="text-fg-red text-sm bg-fg-red/10 rounded-xl px-4 py-3">{error}</p>
              )}

              <button
                className={btnCls}
                disabled={saving || !motto.trim()}
                onClick={finish}
              >
                {saving ? <Loader2 size={18} className="animate-spin" /> : null}
                {saving ? 'Entering the Arena…' : 'Enter the Arena'}
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  )
}
