import MissionCard, { type MissionStatus } from './MissionCard'
import XPBar from './XPBar'
import type { Module } from '@/lib/database.types'
import type { ArenaMeta } from '@/lib/modules-data'

type Props = {
  arena: ArenaMeta
  modules: Module[]
  approvedIds: Set<number>
  pendingIds: Set<number>
  revisionIds: Set<number>
  arenaXpEarned: number
}

function getStatus(
  module: Module,
  approvedIds: Set<number>,
  pendingIds: Set<number>,
  revisionIds: Set<number>,
  modules: Module[],
): MissionStatus {
  if (approvedIds.has(module.id)) return 'approved'
  if (pendingIds.has(module.id)) return 'pending'
  if (revisionIds.has(module.id)) return 'revision'

  // First module of the arena is always available
  const arenaModules = modules.filter((m) => m.arena === module.arena).sort((a, b) => a.id - b.id)
  const idx = arenaModules.findIndex((m) => m.id === module.id)
  if (idx === 0) return 'available'

  const prev = arenaModules[idx - 1]
  return approvedIds.has(prev.id) ? 'available' : 'locked'
}

const barColors: Record<number, string> = {
  1: 'bg-fg-teal',
  2: 'bg-fg-primary',
  3: 'bg-fg-gold',
  4: 'bg-fg-red',
}

export default function ArenaCard({
  arena,
  modules,
  approvedIds,
  pendingIds,
  revisionIds,
  arenaXpEarned,
}: Props) {
  const completed = modules.filter((m) => approvedIds.has(m.id)).length

  return (
    <div className="bg-white rounded-2xl border border-fg-lavender overflow-hidden">
      {/* Header */}
      <div className={`px-5 py-4 ${arena.color} bg-opacity-10`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs font-semibold text-fg-mid uppercase tracking-widest">
              Arena {arena.number}
            </p>
            <h3 className={`font-display text-xl font-bold ${arena.textColor}`}>
              {arena.name}
            </h3>
            <p className="text-xs text-fg-mid">{arena.subtitle}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-display font-extrabold text-fg-dark">
              {completed}
              <span className="text-base font-medium text-fg-mid">/{modules.length}</span>
            </p>
            <p className="text-xs text-fg-mid">missions done</p>
          </div>
        </div>
        <XPBar
          current={arenaXpEarned}
          max={arena.totalXp}
          color={barColors[arena.number]}
          label={`Arena ${arena.number} XP`}
        />
      </div>

      {/* Mission list */}
      <div className="p-4 space-y-2">
        {modules.map((m) => (
          <MissionCard
            key={m.id}
            module={m}
            status={getStatus(m, approvedIds, pendingIds, revisionIds, modules)}
          />
        ))}
      </div>
    </div>
  )
}
