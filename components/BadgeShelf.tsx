import { Award } from 'lucide-react'

type BadgeItem = {
  moduleId: number
  badgeName: string
  earned: boolean
  earnedAt?: string
}

type Props = {
  badges: BadgeItem[]
}

export default function BadgeShelf({ badges }: Props) {
  if (badges.length === 0) {
    return (
      <div className="text-center py-12 text-fg-mid">
        <Award size={40} className="mx-auto mb-3 opacity-30" />
        <p className="text-sm">No badges yet. Complete your first mission!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
      {badges.map((b) => (
        <div
          key={b.moduleId}
          className={`flex flex-col items-center gap-2 rounded-xl p-3 border transition-all ${
            b.earned
              ? 'bg-white border-fg-lavender shadow-sm'
              : 'bg-fg-lavender/40 border-transparent opacity-40'
          }`}
        >
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
              b.earned ? 'bg-fg-primary/10' : 'bg-fg-mid/10'
            }`}
          >
            {b.earned ? '🏅' : '🔒'}
          </div>
          <div className="text-center">
            <p className={`text-[11px] font-semibold leading-tight ${b.earned ? 'text-fg-dark' : 'text-fg-mid'}`}>
              {b.badgeName}
            </p>
            <p className="text-[10px] text-fg-mid mt-0.5">M{b.moduleId}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
