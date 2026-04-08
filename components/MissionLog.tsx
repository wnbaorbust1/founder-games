'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, CheckCircle, Lock, Circle, Clock, AlertCircle } from 'lucide-react'
import type { Module } from '@/lib/database.types'

type SubmissionMap = Map<number, 'approved' | 'pending' | 'revision'>

type ArenaGroup = {
  arena: number
  label: string
  color: string
  modules: Module[]
}

type Props = {
  arenas: ArenaGroup[]
  submissions: SubmissionMap
  currentModuleId: number
}

function statusIcon(
  moduleId: number,
  currentId: number,
  subs: SubmissionMap,
  modules: Module[],
) {
  const status = subs.get(moduleId)
  if (status === 'approved')  return <CheckCircle size={15} className="text-fg-teal shrink-0" />
  if (status === 'pending')   return <Clock size={15} className="text-amber-400 shrink-0" />
  if (status === 'revision')  return <AlertCircle size={15} className="text-fg-red shrink-0" />
  if (moduleId === currentId) return (
    <span className="w-[15px] h-[15px] rounded-full bg-fg-primary shrink-0 animate-pulse" />
  )

  // Locked if previous unapproved
  const sorted = [...modules].sort((a, b) => a.id - b.id)
  const idx = sorted.findIndex((m) => m.id === moduleId)
  if (idx > 0 && subs.get(sorted[idx - 1].id) !== 'approved') {
    return <Lock size={13} className="text-fg-mid/50 shrink-0" />
  }

  return <Circle size={15} className="text-fg-lavender shrink-0" />
}

export default function MissionLog({ arenas, submissions, currentModuleId }: Props) {
  const [openArenas, setOpenArenas] = useState<Set<number>>(
    new Set([arenas.find((a) => a.modules.some((m) => m.id === currentModuleId))?.arena ?? 1])
  )

  function toggle(arena: number) {
    setOpenArenas((prev) => {
      const next = new Set(prev)
      next.has(arena) ? next.delete(arena) : next.add(arena)
      return next
    })
  }

  return (
    <div className="space-y-3">
      {arenas.map(({ arena, label, color, modules }) => {
        const open = openArenas.has(arena)
        const completed = modules.filter((m) => submissions.get(m.id) === 'approved').length

        return (
          <div
            key={arena}
            className="bg-white rounded-[16px] overflow-hidden"
            style={{ border: '1px solid rgba(108,63,245,0.10)' }}
          >
            {/* Accordion header */}
            <button
              onClick={() => toggle(arena)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-fg-bg transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: color }}
                />
                <div>
                  <p className="font-display font-bold text-[15px] text-fg-dark">
                    Arena {arena.toString().padStart(2, '0')} — {label}
                  </p>
                  <p className="text-[12px] text-fg-mid">
                    {completed} / {modules.length} completed
                  </p>
                </div>
              </div>
              <ChevronDown
                size={18}
                className="text-fg-mid transition-transform duration-200 shrink-0"
                style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>

            {/* Module list */}
            {open && (
              <div className="border-t border-fg-lavender divide-y divide-fg-lavender">
                {modules.map((mod) => {
                  const status = submissions.get(mod.id)
                  const isCurrent = mod.id === currentModuleId

                  return (
                    <Link
                      key={mod.id}
                      href={`/dashboard/module/${mod.id}`}
                      className={`flex items-center gap-3 px-5 py-3.5 hover:bg-fg-bg transition-colors ${isCurrent ? 'bg-fg-lavender/40' : ''}`}
                    >
                      {statusIcon(mod.id, currentModuleId, submissions, modules)}
                      <div className="flex-1 min-w-0">
                        <p className={`text-[13px] font-medium truncate ${isCurrent ? 'text-fg-primary' : 'text-fg-dark'}`}>
                          M{mod.id}: {mod.title}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        {status === 'approved' ? (
                          <span className="text-[12px] font-bold text-fg-teal">
                            +{mod.xp_reward} XP
                          </span>
                        ) : status === 'pending' ? (
                          <span className="text-[11px] text-amber-500 font-semibold">Pending</span>
                        ) : (
                          <span className="text-[12px] text-fg-mid">+{mod.xp_reward}</span>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
