'use client'

import { useEffect, useState } from 'react'

type Props = {
  current: number
  max: number
  color?: string   // Tailwind bg class, default fg-primary
  label?: string
}

export default function XPBar({ current, max, color = 'bg-fg-primary', label }: Props) {
  const [width, setWidth] = useState(0)
  const pct = Math.min(Math.round((current / max) * 100), 100)

  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 80)
    return () => clearTimeout(t)
  }, [pct])

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-medium text-fg-mid">{label}</span>
          <span className="text-xs font-semibold text-fg-dark">
            {current.toLocaleString()} / {max.toLocaleString()} XP
          </span>
        </div>
      )}
      <div className="h-3 w-full rounded-full bg-fg-lavender overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
          style={{ width: `${width}%` }}
        />
      </div>
      {!label && (
        <p className="mt-1 text-right text-xs text-fg-mid">
          {current.toLocaleString()} / {max.toLocaleString()} XP
        </p>
      )}
    </div>
  )
}
