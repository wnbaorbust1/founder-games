import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { MODULES, MODULES_BY_ARENA } from '@/lib/modules-data'
import MissionLog from '@/components/MissionLog'

// ─────────────────────────────────────────────
// Arena config
// ─────────────────────────────────────────────
const ARENAS = [
  { arena: 1, label: 'The Reaping',     color: '#00D4AA', bg: '#00D4AA' },
  { arena: 2, label: 'Training Center', color: '#6C3FF5', bg: '#6C3FF5' },
  { arena: 3, label: 'The Arena',       color: '#FF4D6D', bg: '#FF4D6D' },
  { arena: 4, label: 'Victory Tour',    color: '#FFD60A', bg: '#FFD60A' },
]

const RISK_STYLES: Record<string, { bg: string; color: string }> = {
  NONE:   { bg: '#E0FFF9', color: '#00A896' },
  LOW:    { bg: '#E0FFF9', color: '#00A896' },
  MEDIUM: { bg: '#FFF8E0', color: '#B38600' },
  HIGH:   { bg: '#FFE5EA', color: '#CC1F3A' },
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Fetch student + submissions in parallel
  const [{ data: student }, { data: rawSubs }] = await Promise.all([
    supabase.from('students').select('*').eq('id', user.id).single(),
    supabase
      .from('submissions')
      .select('module_id, status, xp_earned')
      .eq('student_id', user.id),
  ])

  // If not onboarded, redirect
  if (student && !student.founder_type) redirect('/onboarding')

  // Build submission map
  const submissions = new Map<number, 'approved' | 'pending' | 'revision'>(
    (rawSubs ?? []).map((s) => [s.module_id, s.status as 'approved' | 'pending' | 'revision'])
  )
  const approvedIds = new Set(
    (rawSubs ?? []).filter((s) => s.status === 'approved').map((s) => s.module_id)
  )

  // Find today's mission: first non-approved module
  const todayModule = MODULES.find((m) => {
    if (approvedIds.has(m.id)) return false
    if (m.id === 1) return true
    const prev = MODULES.find((p) => p.id === m.id - 1)
    return prev ? approvedIds.has(prev.id) : false
  }) ?? MODULES[MODULES.length - 1]

  const arenaData = ARENAS.find((a) => a.arena === todayModule.arena) ?? ARENAS[0]
  const riskStyle = RISK_STYLES[todayModule.tracker_jacker_risk]
  const todayStatus = submissions.get(todayModule.id)

  // Arena groups for mission log
  const arenaGroups = ARENAS.map((a) => ({
    ...a,
    modules: MODULES_BY_ARENA(a.arena),
  }))

  const totalCompleted = approvedIds.size

  return (
    <div>
      {/* ── ARENA BANNER ── */}
      <div
        className="px-6 py-3 flex items-center justify-between"
        style={{ background: arenaData.bg }}
      >
        <p
          className="font-display font-bold text-[14px] tracking-[2px] text-white uppercase"
        >
          ARENA 0{todayModule.arena} — {arenaData.label}
        </p>
        <span className="text-white/70 text-[12px] font-medium">
          {totalCompleted}/30 missions complete
        </span>
      </div>

      <div className="px-6 py-6 space-y-6">

        {/* ── TODAY'S MISSION CARD ── */}
        <div
          className="bg-white rounded-[16px] p-6"
          style={{
            borderLeft: '5px solid #6C3FF5',
            boxShadow: '0 2px 16px rgba(108,63,245,0.10)',
            border: '1px solid rgba(108,63,245,0.10)',
            borderLeftWidth: '5px',
            borderLeftColor: '#6C3FF5',
          }}
        >
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-[12px] font-semibold text-fg-mid uppercase tracking-widest mb-1.5">
                Today's Mission · Module {todayModule.id}
              </p>
              <h2 className="font-display font-bold text-[22px] text-fg-dark leading-tight">
                {todayModule.title}
              </h2>
              <p className="text-[14px] text-fg-mid mt-1">60–90 minutes</p>
            </div>

            {/* Status badge */}
            {todayStatus === 'approved' && (
              <span className="shrink-0 text-[12px] font-bold bg-fg-teal/15 text-fg-teal px-3 py-1.5 rounded-full">
                ✓ Completed
              </span>
            )}
            {todayStatus === 'pending' && (
              <span className="shrink-0 text-[12px] font-bold bg-amber-50 text-amber-600 px-3 py-1.5 rounded-full">
                ⏳ Submitted
              </span>
            )}
            {todayStatus === 'revision' && (
              <span className="shrink-0 text-[12px] font-bold bg-fg-red/10 text-fg-red px-3 py-1.5 rounded-full">
                ↩ Revision
              </span>
            )}
            {!todayStatus && (
              <span className="shrink-0 text-[12px] font-bold bg-fg-lavender text-fg-mid px-3 py-1.5 rounded-full">
                Not Started
              </span>
            )}
          </div>

          {/* XP + Tracker Jacker pills */}
          <div className="flex flex-wrap gap-2 mb-5">
            <span
              className="text-[13px] font-bold px-3 py-1 rounded-full"
              style={{ background: '#E0FFF9', color: '#00A896' }}
            >
              +{todayModule.xp_reward} XP
            </span>
            <span
              className="text-[13px] font-bold px-3 py-1 rounded-full"
              style={riskStyle}
            >
              TJ Risk: {todayModule.tracker_jacker_risk}
            </span>
            <span className="text-[13px] text-fg-mid bg-fg-lavender px-3 py-1 rounded-full">
              🏅 {todayModule.badge_name}
            </span>
          </div>

          {/* CTA */}
          {todayStatus !== 'approved' && (
            <Link
              href={`/dashboard/module/${todayModule.id}`}
              className="inline-flex items-center justify-center bg-fg-primary text-white font-medium text-[15px] px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              {todayStatus === 'pending'
                ? 'View Submission'
                : todayStatus === 'revision'
                ? 'Revise & Resubmit'
                : 'Start Mission'}
            </Link>
          )}
        </div>

        {/* ── MISSION LOG ── */}
        <div>
          <h3 className="font-display font-bold text-[18px] text-fg-dark mb-4">
            Mission Log
          </h3>
          <MissionLog
            arenas={arenaGroups}
            submissions={submissions}
            currentModuleId={todayModule.id}
          />
        </div>

      </div>
    </div>
  )
}
