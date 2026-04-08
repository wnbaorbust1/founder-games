import Link from 'next/link'
import { Lock, Clock, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react'
import type { Module } from '@/lib/database.types'

export type MissionStatus = 'locked' | 'available' | 'pending' | 'approved' | 'revision'

type Props = {
  module: Module
  status: MissionStatus
}

const riskColors: Record<string, string> = {
  NONE: 'bg-fg-teal/10 text-fg-teal',
  LOW: 'bg-fg-teal/10 text-fg-teal',
  MEDIUM: 'bg-fg-gold/20 text-amber-600',
  HIGH: 'bg-fg-red/10 text-fg-red',
}

const statusConfig: Record<MissionStatus, {
  icon: React.ReactNode
  label: string
  card: string
  badge: string
}> = {
  locked: {
    icon: <Lock size={14} />,
    label: 'Locked',
    card: 'bg-white/60 border-fg-lavender opacity-60 cursor-not-allowed',
    badge: 'bg-fg-lavender text-fg-mid',
  },
  available: {
    icon: <ChevronRight size={14} />,
    label: 'Start',
    card: 'bg-white border-fg-lavender hover:border-fg-primary hover:shadow-md cursor-pointer transition-all',
    badge: 'bg-fg-primary/10 text-fg-primary',
  },
  pending: {
    icon: <Clock size={14} />,
    label: 'Pending',
    card: 'bg-white border-fg-gold/40 cursor-pointer',
    badge: 'bg-fg-gold/20 text-amber-600',
  },
  approved: {
    icon: <CheckCircle size={14} />,
    label: 'Completed',
    card: 'bg-fg-teal/5 border-fg-teal/30 cursor-pointer',
    badge: 'bg-fg-teal/15 text-fg-teal',
  },
  revision: {
    icon: <AlertCircle size={14} />,
    label: 'Revision',
    card: 'bg-fg-red/5 border-fg-red/30 cursor-pointer',
    badge: 'bg-fg-red/10 text-fg-red',
  },
}

export default function MissionCard({ module, status }: Props) {
  const cfg = statusConfig[status]

  const inner = (
    <div className={`rounded-xl border p-4 ${cfg.card}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-fg-mid">M{module.id}</span>
            {module.tracker_jacker_risk !== 'NONE' && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${riskColors[module.tracker_jacker_risk]}`}>
                TJ {module.tracker_jacker_risk}
              </span>
            )}
          </div>
          <p className="text-sm font-semibold text-fg-dark leading-snug truncate">
            {module.title}
          </p>
          <p className="mt-1 text-xs text-fg-mid">
            +{module.xp_reward} XP · {module.badge_name} Badge
          </p>
        </div>
        <span className={`shrink-0 flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full ${cfg.badge}`}>
          {cfg.icon}
          {cfg.label}
        </span>
      </div>
    </div>
  )

  if (status === 'locked') return inner

  return (
    <Link href={`/dashboard/module/${module.id}`}>
      {inner}
    </Link>
  )
}
