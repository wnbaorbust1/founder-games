'use client'

import { useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  xp: number
  badgeName?: string
  onDismiss: () => void
}

const COLORS = ['#6C3FF5', '#00D4AA', '#FFD60A', '#FF4D6D', '#4A2FA0', '#00A896']

type Particle = {
  id: number
  x: number
  y: number
  color: string
  size: number
  delay: number
  dx: number
  dy: number
}

export default function XPCelebration({ xp, badgeName, onDismiss }: Props) {
  // Auto-dismiss after 2.5s
  useEffect(() => {
    const t = setTimeout(onDismiss, 2500)
    return () => clearTimeout(t)
  }, [onDismiss])

  const particles: Particle[] = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,     // 10–90 vw
      y: 10 + Math.random() * 80,     // 10–90 vh
      color: COLORS[i % COLORS.length],
      size: 6 + Math.floor(Math.random() * 10),
      delay: Math.random() * 0.4,
      dx: (Math.random() - 0.5) * 200,
      dy: (Math.random() - 0.5) * 200,
    }))
  , [])

  return (
    <AnimatePresence>
      <motion.div
        key="xp-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onDismiss}
        className="fixed inset-0 z-[100] flex items-center justify-center"
        style={{ background: 'rgba(26,26,46,0.85)', backdropFilter: 'blur(4px)' }}
      >
        {/* Particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, x: '50vw', y: '50vh', scale: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: `calc(${p.x}vw)`,
              y: `calc(${p.y}vh)`,
              scale: [0, 1.2, 1],
            }}
            transition={{ duration: 1.2, delay: p.delay, ease: 'easeOut' }}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              background: p.color,
            }}
          />
        ))}

        {/* Center content */}
        <div className="relative text-center space-y-4 pointer-events-none select-none">
          {/* XP number */}
          <motion.p
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.1 }}
            className="font-display font-extrabold leading-none"
            style={{ fontSize: 64, color: '#00D4AA' }}
          >
            +{xp} XP
          </motion.p>

          {/* Badge unlock */}
          {badgeName && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20, delay: 0.35 }}
              className="flex flex-col items-center gap-3"
            >
              {/* Badge circle */}
              <motion.div
                initial={{ rotate: -180, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.5 }}
                className="w-20 h-20 rounded-full flex items-center justify-center text-3xl"
                style={{ border: '4px solid #FFD60A', background: 'rgba(255,214,10,0.15)' }}
              >
                🏅
              </motion.div>
              <p
                className="font-display font-bold text-[24px]"
                style={{ color: '#FFD60A' }}
              >
                {badgeName} Badge Unlocked!
              </p>
            </motion.div>
          )}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.8 }}
            className="text-white text-[13px]"
          >
            tap anywhere to continue
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
