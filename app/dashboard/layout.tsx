import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Lock, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { MODULES, ARENA_META } from '@/lib/modules-data'
import TrackerJackerMonitor from '@/components/TrackerJackerMonitor'

// ─────────────────────────────────────────────
// Arena config
// ─────────────────────────────────────────────
const ARENA_THRESHOLDS = [
  { arena: 1, min: 0,    max: 1850,  color: '#00D4AA', label: 'The Reaping'      },
  { arena: 2, min: 1851, max: 4300,  color: '#6C3FF5', label: 'Training Center'  },
  { arena: 3, min: 4301, max: 7450,  color: '#FF4D6D', label: 'The Arena'        },
  { arena: 4, min: 7451, max: 10000, color: '#FFD60A', label: 'Victory Tour'     },
]

function getArenaInfo(xp: number) {
  return ARENA_THRESHOLDS.find((a) => xp <= a.max) ?? ARENA_THRESHOLDS[3]
}

// ─────────────────────────────────────────────
// Layout (server component)
// ─────────────────────────────────────────────
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [{ data: student }, { data: badges }, { data: districts }] = await Promise.all([
    supabase.from('students').select('*').eq('id', user.id).single(),
    supabase.from('badges').select('module_id, badge_name').eq('student_id', user.id),
    supabase.from('districts').select('name, total_xp').order('total_xp', { ascending: false }).limit(5),
  ])

  const xp = student?.total_xp ?? 0
  const arenaInfo = getArenaInfo(xp)
  const nextArena = ARENA_THRESHOLDS.find((a) => a.arena === arenaInfo.arena + 1)
  const progressPct = nextArena
    ? Math.round(((xp - arenaInfo.min) / (arenaInfo.max - arenaInfo.min)) * 100)
    : 100
  const xpToNext = nextArena ? nextArena.min - xp : 0

  const earnedIds = new Set((badges ?? []).map((b) => b.module_id))
  const first9 = MODULES.slice(0, 9)

  const studentDistrict = student?.class_code
    ? await supabase
        .from('districts')
        .select('name')
        .eq('class_code', student.class_code)
        .maybeSingle()
        .then(({ data }) => data?.name)
    : null

  const initials = (student?.name ?? 'FG')
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="min-h-screen bg-fg-bg flex flex-col">

      {/* ── Top bar (mobile) ── */}
      <header className="md:hidden bg-white border-b border-fg-lavender h-14 flex items-center justify-between px-4 sticky top-0 z-40">
        <Link href="/dashboard" className="font-display font-bold text-[16px] text-fg-primary">
          THE FOUNDER GAMES
        </Link>
        <span className="text-xs font-bold text-fg-primary bg-fg-primary/10 px-3 py-1 rounded-full">
          {xp.toLocaleString()} XP
        </span>
      </header>

      <div className="flex flex-1">

        {/* ── SIDEBAR ── */}
        <aside
          className="hidden md:flex flex-col w-[260px] shrink-0 sticky top-0 h-screen overflow-y-auto"
          style={{ background: '#FFFFFF', borderRight: '1px solid rgba(108,63,245,0.10)' }}
        >
          {/* Logo */}
          <div className="px-5 pt-6 pb-4 border-b border-fg-lavender">
            <Link href="/dashboard" className="font-display font-bold text-[16px] text-fg-primary">
              THE FOUNDER GAMES
            </Link>
          </div>

          {/* Student card */}
          <div className="px-5 py-5 border-b border-fg-lavender">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-white text-[16px] shrink-0"
                style={{ background: '#6C3FF5' }}
              >
                {initials}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-[16px] text-fg-dark truncate">
                  {student?.name ?? 'Founder'}
                </p>
                <p className="text-[13px] text-fg-mid">
                  {student?.founder_type || 'Founder'}
                </p>
              </div>
            </div>
          </div>

          {/* XP section */}
          <div className="px-5 py-5 border-b border-fg-lavender space-y-3">
            <p className="text-[12px] font-semibold text-fg-mid uppercase tracking-widest">
              Total XP
            </p>
            <div className="flex items-end gap-2">
              <p className="font-display font-bold text-[32px] text-fg-primary leading-none">
                {xp.toLocaleString()}
              </p>
              <span
                className="text-[11px] font-bold px-2 py-0.5 rounded-full mb-1"
                style={{ background: `${arenaInfo.color}20`, color: arenaInfo.color }}
              >
                Arena {arenaInfo.arena}
              </span>
            </div>

            {/* Progress bar */}
            <div>
              <div className="h-2.5 rounded-full bg-fg-lavender overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${progressPct}%`, background: '#00D4AA' }}
                />
              </div>
              {xpToNext > 0 && (
                <p className="text-[12px] text-fg-mid mt-1.5">
                  <span className="font-semibold text-fg-dark">{xpToNext.toLocaleString()} XP</span>
                  {' '}to Arena {arenaInfo.arena + 1}
                </p>
              )}
            </div>
          </div>

          {/* Badge shelf */}
          <div className="px-5 py-5 border-b border-fg-lavender">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[13px] font-medium text-fg-mid">Your Badges</p>
              <Link href="/dashboard/vault" className="text-[11px] text-fg-primary hover:underline">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {first9.map((mod) => {
                const earned = earnedIds.has(mod.id)
                const arenaColor = ARENA_META.find((a) => a.number === mod.arena)?.color.replace('bg-', '') ?? '#6C3FF5'
                return (
                  <div
                    key={mod.id}
                    title={earned ? mod.badge_name : 'Locked'}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold transition-opacity"
                    style={{
                      border: earned ? `2px solid ${arenaColor === 'fg-primary' ? '#6C3FF5' : arenaColor === 'fg-teal' ? '#00D4AA' : arenaColor === 'fg-gold' ? '#FFD60A' : '#FF4D6D'}` : '2px solid #E0D8FF',
                      background: earned ? 'rgba(108,63,245,0.06)' : '#F8F5FF',
                      opacity: earned ? 1 : 0.4,
                    }}
                  >
                    {earned ? (
                      <span className="text-fg-primary">M{mod.id}</span>
                    ) : (
                      <Lock size={10} className="text-fg-mid" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* District standings */}
          <div className="px-5 py-5 border-b border-fg-lavender">
            <p className="text-[13px] font-medium text-fg-mid mb-3">District Standings</p>
            {(districts ?? []).slice(0, 3).map((d, i) => (
              <div
                key={d.name}
                className="flex items-center gap-2 py-2 px-2 rounded-lg mb-1 text-[13px]"
                style={{
                  background: d.name === studentDistrict ? '#F0ECFF' : 'transparent',
                }}
              >
                <span className="font-bold text-fg-primary w-4 text-center">{i + 1}</span>
                <span className="flex-1 text-fg-dark truncate">{d.name}</span>
                <span className="font-semibold text-fg-mid text-[12px]">
                  {(d.total_xp ?? 0).toLocaleString()} XP
                </span>
              </div>
            ))}
          </div>

          {/* Sign out */}
          <div className="px-5 py-4 mt-auto">
            <form>
              <button
                formAction={async () => {
                  'use server'
                  const supabase = await createClient()
                  await supabase.auth.signOut()
                  redirect('/login')
                }}
                className="flex items-center gap-2 text-[13px] text-fg-mid hover:text-fg-red transition-colors"
              >
                <LogOut size={14} />
                Sign out
              </button>
            </form>
          </div>
        </aside>

        {/* ── Main content ── */}
        <main className="flex-1 min-w-0 pb-20 md:pb-0">
          {children}
        </main>
      </div>

      {/* Global Tracker Jacker polling — shows on any dashboard page */}
      <TrackerJackerMonitor />

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-fg-lavender flex z-40">
        {[
          { href: '/dashboard',             label: 'Home'   },
          { href: '/dashboard/vault',       label: 'Vault'  },
          { href: '/dashboard/leaderboard', label: 'Ranks'  },
        ].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center gap-1 py-3 text-[11px] font-medium text-fg-mid hover:text-fg-primary transition-colors"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
