'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { Trophy, Users, Zap } from 'lucide-react'

type DistrictStanding = {
  district_id: string
  district_name: string
  total_xp: number
  member_count: number
}

const MEDAL_COLORS = ['#FFD60A', '#C0C0C0', '#CD7F32']
const MEDAL_LABELS = ['1st', '2nd', '3rd']
const PODIUM_HEIGHTS = [180, 140, 110]

export default function LeaderboardPage() {
  const [standings, setStandings] = useState<DistrictStanding[]>([])
  const [myDistrictId, setMyDistrictId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: student } = await supabase
        .from('students')
        .select('district_id')
        .eq('id', user.id)
        .single()

      setMyDistrictId(student?.district_id ?? null)

      const { data } = await supabase.rpc('district_standings')
      if (data) setStandings(data as DistrictStanding[])
      setLoading(false)
    }
    load()
  }, [])

  const top3 = standings.slice(0, 3)
  // Podium visual order: 2nd (left), 1st (center), 3rd (right)
  const podiumOrder = top3.length >= 3
    ? [top3[1], top3[0], top3[2]]
    : top3.length === 2
    ? [top3[1], top3[0]]
    : top3
  const podiumIndexes = top3.length >= 3 ? [1, 0, 2] : top3.length === 2 ? [1, 0] : [0]

  return (
    <div className="min-h-screen" style={{ background: '#F8F5FF' }}>
      {/* Header banner */}
      <div
        className="w-full px-6 py-10 text-center"
        style={{ background: 'linear-gradient(135deg, #6C3FF5 0%, #4A2FA0 100%)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy size={28} color="#FFD60A" />
            <h1
              className="font-display font-bold"
              style={{ fontSize: 32, color: '#fff' }}
            >
              The Arena Standings
            </h1>
            <Trophy size={28} color="#FFD60A" />
          </div>
          <p className="text-white/60 text-sm">Districts ranked by total XP earned</p>
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10 space-y-10">

        {/* Podium */}
        {!loading && top3.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-end justify-center gap-4">
              {podiumOrder.map((district, i) => {
                const origIdx = podiumIndexes[i]
                const medalColor = MEDAL_COLORS[origIdx]
                const podiumH = PODIUM_HEIGHTS[origIdx]
                const isFirst = origIdx === 0

                return (
                  <motion.div
                    key={district.district_id}
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    style={{ transformOrigin: 'bottom' }}
                    className="flex flex-col items-center"
                  >
                    {/* Info above podium block */}
                    <div className="flex flex-col items-center gap-1 mb-2">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg"
                        style={{
                          background: medalColor,
                          color: origIdx === 0 ? '#1A1A2E' : '#fff',
                          boxShadow: `0 4px 16px ${medalColor}66`,
                        }}
                      >
                        {MEDAL_LABELS[origIdx]}
                      </div>
                      <p
                        className="font-display font-bold text-center leading-tight"
                        style={{
                          fontSize: isFirst ? 15 : 13,
                          color: '#1A1A2E',
                          maxWidth: 100,
                        }}
                      >
                        {district.district_name}
                      </p>
                      <p className="text-xs font-bold" style={{ color: medalColor }}>
                        {district.total_xp.toLocaleString()} XP
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Users size={10} />
                        {district.member_count}
                      </p>
                    </div>

                    {/* Podium block */}
                    <div
                      className="w-28 rounded-t-lg"
                      style={{
                        height: podiumH,
                        background: `linear-gradient(180deg, ${medalColor}33 0%, ${medalColor}11 100%)`,
                        border: `2px solid ${medalColor}66`,
                      }}
                    />
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Full standings table */}
        <div>
          <h2
            className="font-display font-bold mb-4"
            style={{ fontSize: 20, color: '#1A1A2E' }}
          >
            Full Standings
          </h2>

          {loading ? (
            <div className="text-center py-12 text-gray-400">Loading standings...</div>
          ) : standings.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Trophy size={40} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">No districts ranked yet. The battle begins soon.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {standings.map((district, idx) => {
                const isMe = district.district_id === myDistrictId
                const rankColor = idx === 0 ? '#FFD60A' : idx === 1 ? '#C0C0C0' : idx === 2 ? '#CD7F32' : '#6C3FF5'

                return (
                  <motion.div
                    key={district.district_id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 * idx }}
                    className="flex items-center gap-4 px-5 py-4 rounded-xl"
                    style={{
                      background: isMe ? '#F0ECFF' : '#fff',
                      border: isMe ? '2px solid #6C3FF5' : '1px solid #E8E4F0',
                      boxShadow: isMe
                        ? '0 2px 12px rgba(108,63,245,0.12)'
                        : '0 1px 4px rgba(0,0,0,0.04)',
                    }}
                  >
                    {/* Rank badge */}
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm flex-shrink-0"
                      style={{
                        background: idx < 3 ? rankColor : '#E8E4F0',
                        color: idx < 3 ? (idx === 0 ? '#1A1A2E' : '#fff') : '#6B7280',
                      }}
                    >
                      {idx + 1}
                    </div>

                    {/* District info */}
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-display font-semibold truncate"
                        style={{ fontSize: 15, color: '#1A1A2E' }}
                      >
                        {district.district_name}
                        {isMe && (
                          <span
                            className="ml-2 text-xs font-bold"
                            style={{ color: '#6C3FF5' }}
                          >
                            YOUR DISTRICT
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <Users size={10} />
                        {district.member_count} founder{district.member_count !== 1 ? 's' : ''}
                      </p>
                    </div>

                    {/* XP */}
                    <div className="text-right flex-shrink-0">
                      <p
                        className="font-display font-bold flex items-center gap-1"
                        style={{ fontSize: 16, color: isMe ? '#6C3FF5' : '#1A1A2E' }}
                      >
                        <Zap size={14} color="#FFD60A" />
                        {district.total_xp.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-400">XP</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
