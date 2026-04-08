'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, X, Zap } from 'lucide-react'

const POLL_INTERVAL = 30_000 // 30 seconds
const STORAGE_KEY = 'tj_dismissed'

type TJPayload = {
  active: true
  challengeId: string
  message: string
  launchedAt: string
} | { active: false }

function getDismissed(): Set<string> {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return new Set(raw ? JSON.parse(raw) : [])
  } catch {
    return new Set()
  }
}

function markDismissed(key: string) {
  try {
    const set = getDismissed()
    set.add(key)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...set]))
  } catch { /* noop */ }
}

export default function TrackerJackerMonitor() {
  const [challenge, setChallenge] = useState<{ id: string; message: string } | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  async function poll() {
    try {
      const res = await fetch('/api/check-tracker-jacker', { cache: 'no-store' })
      if (!res.ok) return
      const data: TJPayload = await res.json()

      if (!data.active) {
        // Teacher cleared it — hide if showing
        setChallenge(null)
        return
      }

      // Use launchedAt as the unique key for this TJ session
      // so re-launching a new challenge shows even if the last was dismissed
      const key = `${data.challengeId}:${data.launchedAt}`
      if (getDismissed().has(key)) return

      setChallenge({ id: key, message: data.message })
    } catch { /* noop */ }
  }

  useEffect(() => {
    poll()
    timerRef.current = setInterval(poll, POLL_INTERVAL)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, []) // eslint-disable-line

  function dismiss() {
    if (challenge) markDismissed(challenge.id)
    setChallenge(null)
  }

  return (
    <AnimatePresence>
      {challenge && (
        <motion.div
          key={challenge.id}
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed z-[90] w-[360px] max-w-[calc(100vw-32px)] rounded-[14px] overflow-hidden"
          style={{
            top: 80,
            right: 16,
            boxShadow: '0 8px 40px rgba(255,77,109,0.25)',
          }}
        >
          {/* Header */}
          <div
            className="px-5 py-3 flex items-center justify-between"
            style={{ background: '#FF4D6D' }}
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: [0, -12, 12, -12, 12, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <AlertTriangle size={16} color="#fff" />
              </motion.div>
              <p
                className="font-display font-bold text-[12px] text-white uppercase tracking-[2px]"
              >
                Tracker Jacker Alert
              </p>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
              >
                TEACHER LAUNCHED
              </span>
            </div>
            <button
              onClick={dismiss}
              className="text-white/70 hover:text-white transition-colors ml-2"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="bg-white px-5 py-4 space-y-3">
            <p className="text-[14px] leading-relaxed" style={{ color: '#1A1A2E' }}>
              {challenge.message}
            </p>

            <div
              className="flex items-center gap-2 rounded-lg px-3 py-2"
              style={{ background: '#FFF8E0' }}
            >
              <Zap size={12} color="#B38600" />
              <p className="text-[12px] font-semibold" style={{ color: '#B38600' }}>
                Address this in your next submission reflection.
              </p>
            </div>

            <button
              onClick={dismiss}
              className="w-full text-center text-[13px] font-semibold py-2.5 rounded-[10px] transition-opacity hover:opacity-80"
              style={{ background: '#FF4D6D', color: '#fff' }}
            >
              Got it — I'm on it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
