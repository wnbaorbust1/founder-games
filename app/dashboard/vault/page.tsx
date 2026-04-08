'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Pencil, Check, Lock, Share2, ExternalLink } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { MODULES } from '@/lib/modules-data'

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type Student = {
  id: string
  name: string
  founder_type: string
  founder_motto: string
  business_name: string
  niche_statement: string
  customer_persona: string
  mvp_description: string
  product_url: string
  launch_date: string
  total_users: string
}

type Submission = {
  module_id: number
  submission_url: string
  reflection: string
  xp_earned: number
  submitted_at: string
  status: string
}

type Badge = {
  module_id: number
  badge_name: string
  earned_at: string
}

// ─────────────────────────────────────────────
// Arena labels
// ─────────────────────────────────────────────
const ARENA_LABELS: Record<number, string> = {
  1: 'The Reaping',
  2: 'Training Center',
  3: 'The Arena',
  4: 'Victory Tour',
}

const ARENA_COLORS: Record<number, string> = {
  1: '#00D4AA',
  2: '#6C3FF5',
  3: '#FF4D6D',
  4: '#FFD60A',
}

const ARENA_COMPLETION_BADGES = [
  { arena: 1, name: 'Reaping Survivor',         icon: '⚔️' },
  { arena: 2, name: 'Training Center Graduate', icon: '🎓' },
  { arena: 3, name: 'Arena Champion',           icon: '🏆' },
  { arena: 4, name: 'Victory Tour Victor',      icon: '🚀' },
]

const TABS = ['My Business', 'My Documents', 'My Badges', 'My Story'] as const
type Tab = typeof TABS[number]

// ─────────────────────────────────────────────
// Inline editable field
// ─────────────────────────────────────────────
function EditableField({
  label, value, onChange, multiline = false,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  multiline?: boolean
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null)

  useEffect(() => { setDraft(value) }, [value])

  function startEdit() {
    setEditing(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  function save() {
    setEditing(false)
    if (draft !== value) onChange(draft)
  }

  const sharedCls = 'w-full text-[16px] text-fg-dark bg-fg-bg border border-fg-primary rounded-[10px] px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fg-primary/30 resize-none'

  return (
    <div className="group">
      <p className="text-[12px] font-semibold text-fg-mid uppercase tracking-wide mb-1">{label}</p>
      {editing ? (
        <div className="flex gap-2 items-start">
          {multiline ? (
            <textarea
              ref={inputRef as React.RefObject<HTMLTextAreaElement>}
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={save}
              className={sharedCls}
            />
          ) : (
            <input
              ref={inputRef as React.RefObject<HTMLInputElement>}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={save}
              onKeyDown={(e) => e.key === 'Enter' && save()}
              className={sharedCls}
            />
          )}
          <button onClick={save} className="text-fg-teal hover:opacity-80 mt-2">
            <Check size={16} />
          </button>
        </div>
      ) : (
        <button
          onClick={startEdit}
          className="flex items-start gap-2 w-full text-left group/field"
        >
          <p className="flex-1 text-[16px] text-fg-dark leading-relaxed min-h-[24px]">
            {value || <span className="text-fg-mid/50 italic">Click to add…</span>}
          </p>
          <Pencil
            size={13}
            className="text-fg-mid opacity-0 group-hover/field:opacity-100 transition-opacity mt-1 shrink-0"
          />
        </button>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function VaultPage() {
  const supabase = createClient()
  const [tab, setTab] = useState<Tab>('My Business')
  const [student, setStudent] = useState<Student | null>(null)
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [badges, setBadges] = useState<Badge[]>([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const [{ data: s }, { data: subs }, { data: b }] = await Promise.all([
        supabase.from('students').select('*').eq('id', user.id).single(),
        supabase
          .from('submissions')
          .select('module_id, submission_url, reflection, xp_earned, submitted_at, status')
          .eq('student_id', user.id)
          .eq('status', 'approved')
          .order('submitted_at', { ascending: false }),
        supabase.from('badges').select('module_id, badge_name, earned_at').eq('student_id', user.id),
      ])

      setStudent(s)
      setSubmissions(subs ?? [])
      setBadges(b ?? [])
      setLoading(false)
    }
    load()
  }, [supabase])

  async function saveField(field: keyof Student, value: string) {
    if (!student) return
    setStudent((prev) => prev ? { ...prev, [field]: value } : prev)
    await supabase.from('students').update({ [field]: value }).eq('id', student.id)
  }

  function copyShareLink() {
    if (!student) return
    navigator.clipboard.writeText(`${window.location.origin}/vault/${student.id}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return <div className="flex items-center justify-center h-64 text-fg-mid text-sm">Loading vault…</div>
  }

  // Badge data
  const earnedModuleIds = new Set(badges.map((b) => b.module_id))
  const earnedBadgeMap = new Map(badges.map((b) => [b.module_id, b.earned_at]))
  const approvedModuleIds = new Set(submissions.map((s) => s.module_id))

  // Arena completion
  const arenaComplete = [1, 2, 3, 4].map((a) => {
    const mods = MODULES.filter((m) => m.arena === a)
    return mods.every((m) => approvedModuleIds.has(m.id))
  })

  const totalBadges = earnedModuleIds.size + arenaComplete.filter(Boolean).length
  const totalPossible = 34

  // Story content
  const legacySub = submissions.find((s) => s.module_id === 29)
  const finalSub = submissions.find((s) => s.module_id === 30)

  return (
    <div className="px-6 py-8 space-y-6 max-w-3xl">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[32px] text-fg-dark">
            Your Founder's Vault
          </h1>
          <p className="text-[15px] text-fg-mid mt-1">
            Everything you have built. Your entrepreneurial portfolio.
          </p>
        </div>
        <button
          onClick={copyShareLink}
          className="shrink-0 flex items-center gap-2 text-[13px] font-semibold text-fg-primary bg-fg-primary/10 px-4 py-2.5 rounded-xl hover:bg-fg-primary/15 transition-colors"
        >
          <Share2 size={14} />
          {copied ? 'Copied!' : 'Share Vault'}
        </button>
      </div>

      {/* Card */}
      <div className="rounded-[20px] p-7" style={{ background: '#F0ECFF' }}>

        {/* Tabs */}
        <div className="flex gap-2 mb-7 flex-wrap">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="text-[15px] font-medium px-4 py-2 rounded-xl transition-colors"
              style={
                tab === t
                  ? { background: '#6C3FF5', color: '#fff' }
                  : { background: 'rgba(255,255,255,0.6)', color: '#4A4A6A' }
              }
            >
              {t}
            </button>
          ))}
        </div>

        {/* ── TAB 1: MY BUSINESS ── */}
        {tab === 'My Business' && student && (
          <div className="bg-white rounded-[16px] p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <EditableField label="Business Name" value={student.business_name} onChange={(v) => saveField('business_name', v)} />
              <EditableField label="Product URL" value={student.product_url} onChange={(v) => saveField('product_url', v)} />
              <EditableField label="Launch Date" value={student.launch_date} onChange={(v) => saveField('launch_date', v)} />
              <EditableField label="Total Users" value={student.total_users} onChange={(v) => saveField('total_users', v)} />
            </div>
            <EditableField label="Niche Statement" value={student.niche_statement} onChange={(v) => saveField('niche_statement', v)} multiline />
            <EditableField label="Customer Persona Summary" value={student.customer_persona} onChange={(v) => saveField('customer_persona', v)} multiline />
            <EditableField label="MVP Description" value={student.mvp_description} onChange={(v) => saveField('mvp_description', v)} multiline />
          </div>
        )}

        {/* ── TAB 2: MY DOCUMENTS ── */}
        {tab === 'My Documents' && (
          <div className="bg-white rounded-[16px] p-6">
            {submissions.length === 0 ? (
              <div className="text-center py-12 text-fg-mid">
                <p className="text-[15px]">Complete missions to see your documents here.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {[1, 2, 3, 4].map((arena) => {
                  const arenaSubs = submissions.filter((s) => {
                    const mod = MODULES.find((m) => m.id === s.module_id)
                    return mod?.arena === arena
                  })
                  if (!arenaSubs.length) return null
                  return (
                    <div key={arena}>
                      <p
                        className="text-[11px] font-bold uppercase tracking-widest mb-3"
                        style={{ color: ARENA_COLORS[arena] }}
                      >
                        Arena {arena} — {ARENA_LABELS[arena]}
                      </p>
                      <div className="space-y-2">
                        {arenaSubs.map((sub) => {
                          const mod = MODULES.find((m) => m.id === sub.module_id)
                          return (
                            <div key={sub.module_id} className="flex items-center justify-between gap-3 py-3 border-b border-fg-lavender last:border-0">
                              <div className="flex-1 min-w-0">
                                <p className="text-[14px] font-semibold text-fg-dark truncate">
                                  M{sub.module_id}: {mod?.title}
                                </p>
                                <p className="text-[12px] text-fg-mid">
                                  {new Date(sub.submitted_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </p>
                              </div>
                              <span
                                className="text-[12px] font-bold shrink-0"
                                style={{ color: '#00A896' }}
                              >
                                +{sub.xp_earned} XP
                              </span>
                              {sub.submission_url && (
                                <a
                                  href={sub.submission_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-fg-primary hover:opacity-70 transition-opacity shrink-0"
                                >
                                  <ExternalLink size={14} />
                                </a>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 3: MY BADGES ── */}
        {tab === 'My Badges' && (
          <div className="bg-white rounded-[16px] p-6">
            <p className="text-[14px] font-semibold text-fg-mid mb-5">
              <span className="text-fg-primary font-bold text-[18px]">{totalBadges}</span>
              {' / '}{totalPossible} Badges Earned
            </p>

            {/* Arena completion badges */}
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-fg-mid mb-3">
                Arena Completion
              </p>
              <div className="grid grid-cols-4 gap-3">
                {ARENA_COMPLETION_BADGES.map(({ arena, name, icon }) => {
                  const earned = arenaComplete[arena - 1]
                  return (
                    <div
                      key={arena}
                      className="flex flex-col items-center gap-2 p-3 rounded-[12px] text-center transition-opacity"
                      style={{
                        background: earned ? `${ARENA_COLORS[arena]}10` : '#F8F5FF',
                        border: earned ? `2px solid ${ARENA_COLORS[arena]}` : '2px solid #E0D8FF',
                        opacity: earned ? 1 : 0.3,
                      }}
                    >
                      <span className="text-2xl">{earned ? icon : '🔒'}</span>
                      <p className="text-[11px] font-semibold text-fg-dark leading-tight">{name}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Module badges grid */}
            <p className="text-[11px] font-bold uppercase tracking-widest text-fg-mid mb-3">
              Mission Badges
            </p>
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-3">
              {MODULES.map((mod) => {
                const earned = earnedModuleIds.has(mod.id)
                const date = earnedBadgeMap.get(mod.id)
                const color = ARENA_COLORS[mod.arena]
                return (
                  <div
                    key={mod.id}
                    title={earned ? `${mod.badge_name} — earned ${date ? new Date(date).toLocaleDateString() : ''}` : mod.badge_name}
                    className="flex flex-col items-center gap-1 p-2 rounded-[10px] text-center"
                    style={{ opacity: earned ? 1 : 0.3 }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-bold text-white"
                      style={{ background: earned ? color : '#9CA3AF' }}
                    >
                      {earned ? '🏅' : <Lock size={12} />}
                    </div>
                    <p className="text-[10px] text-fg-mid leading-tight truncate w-full text-center">
                      {mod.badge_name.split(' ').slice(0, 2).join(' ')}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── TAB 4: MY STORY ── */}
        {tab === 'My Story' && student && (
          <div className="bg-white rounded-[16px] p-6 space-y-8">
            {/* Founder identity */}
            <div
              className="rounded-[14px] p-6"
              style={{ background: 'rgba(108,63,245,0.05)', borderLeft: '4px solid #6C3FF5' }}
            >
              <p className="text-[11px] font-bold text-fg-primary uppercase tracking-widest mb-2">
                Founder Identity
              </p>
              <p className="font-display font-bold text-[24px] text-fg-dark">{student.name}</p>
              <p className="text-[16px] text-fg-primary font-medium mt-1">{student.founder_type}</p>
              {student.founder_motto && (
                <blockquote
                  className="mt-4 text-[17px] italic text-fg-dark leading-relaxed"
                  style={{ borderLeft: '3px solid #6C3FF5', paddingLeft: '16px' }}
                >
                  "{student.founder_motto}"
                </blockquote>
              )}
            </div>

            {/* Legacy statement (M29) */}
            {legacySub ? (
              <div>
                <p className="text-[11px] font-bold text-fg-mid uppercase tracking-widest mb-3">
                  Founder's Legacy Statement
                </p>
                <p className="text-[17px] text-fg-dark leading-relaxed italic">
                  {legacySub.reflection}
                </p>
              </div>
            ) : (
              <div className="text-center py-8 text-fg-mid">
                <p className="text-[14px]">Complete Module 29 to write your Legacy Statement.</p>
              </div>
            )}

            {/* What I build next (M30) */}
            {finalSub && (
              <div
                className="rounded-[14px] p-6"
                style={{ background: '#FFFBE0', borderLeft: '4px solid #FFD60A' }}
              >
                <p className="text-[11px] font-bold text-amber-700 uppercase tracking-widest mb-2">
                  What I Will Build Next
                </p>
                <p className="text-[16px] text-fg-dark leading-relaxed">{finalSub.reflection}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
