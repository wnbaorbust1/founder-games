import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { MODULES } from '@/lib/modules-data'
import { ExternalLink, Lock } from 'lucide-react'

const ALL_BADGES = [
  ...MODULES.map((m) => ({ id: `module_${m.id}`, label: m.badge_name ?? `Module ${m.id}` })),
  { id: 'arena_1', label: 'Reaping Survivor' },
  { id: 'arena_2', label: 'Training Champion' },
  { id: 'arena_3', label: 'Arena Victor' },
  { id: 'arena_4', label: 'Victory Tour' },
]

export default async function PublicVaultPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: student } = await supabase
    .from('students')
    .select(
      'id, name, founder_type, founder_motto, business_name, niche_statement, customer_persona, mvp_description, product_url, launch_date, total_users'
    )
    .eq('id', id)
    .single()

  if (!student) notFound()

  const { data: badges } = await supabase
    .from('badges')
    .select('badge_name')
    .eq('student_id', id)

  const { data: submissions } = await supabase
    .from('submissions')
    .select('module_id, reflection')
    .eq('student_id', id)
    .eq('status', 'approved')
    .order('module_id', { ascending: true })

  const earnedBadgeNames = new Set((badges ?? []).map((b) => b.badge_name))
  const earnedBadges = ALL_BADGES.filter((b) => earnedBadgeNames.has(b.label))

  // Legacy statement = module 29 reflection; future plans = module 30 reflection
  const legacyReflection = submissions?.find((s) => s.module_id === 29)?.reflection
  const futurePlans = submissions?.find((s) => s.module_id === 30)?.reflection

  const initials = student.name
    .split(' ')
    .map((w: string) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen" style={{ background: '#F8F5FF' }}>
      {/* Header */}
      <div
        className="w-full px-6 py-10"
        style={{ background: 'linear-gradient(135deg, #6C3FF5 0%, #4A2FA0 100%)' }}
      >
        <div className="max-w-2xl mx-auto flex items-center gap-5">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center font-display font-bold text-2xl flex-shrink-0"
            style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '3px solid rgba(255,255,255,0.3)' }}
          >
            {initials}
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl text-white leading-tight">
              {student.name}
            </h1>
            {student.founder_type && (
              <p className="text-white/70 text-sm mt-1">{student.founder_type} Founder</p>
            )}
            {student.founder_motto && (
              <p className="text-white/80 text-sm mt-1 italic">"{student.founder_motto}"</p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10 space-y-8">

        {/* Business Profile */}
        {student.business_name && (
          <section
            className="rounded-2xl p-6 space-y-4"
            style={{ background: '#fff', border: '1px solid #E8E4F0' }}
          >
            <h2
              className="font-display font-bold"
              style={{ fontSize: 20, color: '#1A1A2E' }}
            >
              {student.business_name}
            </h2>

            {student.niche_statement && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                  What We Do
                </p>
                <p className="text-sm text-gray-700">{student.niche_statement}</p>
              </div>
            )}

            {student.customer_persona && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                  Customer
                </p>
                <p className="text-sm text-gray-700">{student.customer_persona}</p>
              </div>
            )}

            {student.mvp_description && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                  Product
                </p>
                <p className="text-sm text-gray-700">{student.mvp_description}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-4 pt-1">
              {student.product_url && (
                <a
                  href={student.product_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-opacity hover:opacity-80"
                  style={{ background: '#6C3FF5', color: '#fff' }}
                >
                  <ExternalLink size={14} />
                  View Product
                </a>
              )}
              {student.launch_date && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="font-medium">Launched:</span>
                  {student.launch_date}
                </div>
              )}
              {student.total_users && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="font-medium">Users:</span>
                  {student.total_users}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Badges */}
        {earnedBadges.length > 0 && (
          <section>
            <h2
              className="font-display font-bold mb-4"
              style={{ fontSize: 20, color: '#1A1A2E' }}
            >
              Badges Earned
            </h2>
            <div className="flex flex-wrap gap-3">
              {ALL_BADGES.map((badge) => {
                const earned = earnedBadgeNames.has(badge.label)
                return (
                  <div
                    key={badge.id}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold"
                    style={{
                      background: earned ? 'rgba(108,63,245,0.08)' : '#F3F4F6',
                      border: earned ? '1.5px solid #6C3FF5' : '1.5px solid #E5E7EB',
                      color: earned ? '#6C3FF5' : '#9CA3AF',
                    }}
                  >
                    {earned ? '🏅' : <Lock size={10} />}
                    <span>{badge.label}</span>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Legacy Statement */}
        {legacyReflection && (
          <section
            className="rounded-2xl p-6"
            style={{
              background: 'linear-gradient(135deg, rgba(108,63,245,0.06) 0%, rgba(0,212,170,0.06) 100%)',
              border: '1px solid rgba(108,63,245,0.15)',
            }}
          >
            <p
              className="font-display font-bold mb-3"
              style={{ fontSize: 16, color: '#6C3FF5' }}
            >
              My Founder Legacy
            </p>
            <p className="text-sm text-gray-700 leading-relaxed italic">
              "{legacyReflection}"
            </p>
          </section>
        )}

        {/* Future Plans */}
        {futurePlans && (
          <section
            className="rounded-2xl p-6"
            style={{
              background: 'rgba(0,212,170,0.06)',
              border: '1px solid rgba(0,212,170,0.2)',
            }}
          >
            <p
              className="font-display font-bold mb-3"
              style={{ fontSize: 16, color: '#00D4AA' }}
            >
              Where I'm Headed
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {futurePlans}
            </p>
          </section>
        )}

        {/* Footer */}
        <div className="text-center pt-4 pb-8">
          <p className="text-xs text-gray-400">
            Built with{' '}
            <span className="font-semibold" style={{ color: '#6C3FF5' }}>
              The Founder Games
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
