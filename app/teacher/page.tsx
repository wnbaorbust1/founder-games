'use client'

import { useEffect, useState, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  Users, ClipboardList, Zap, ChevronDown, ChevronUp, ChevronRight,
  Copy, Check, RefreshCw, ExternalLink, AlertTriangle, Search,
  ArrowUpDown, ArrowUp, ArrowDown, Shield, X
} from 'lucide-react'

// ─── Types ─────────────────────────────────────────────────────────────────────

type Student = {
  id: string
  name: string
  email: string
  total_xp: number
  current_arena: number
  created_at: string
  last_active: string | null
  modules_done: number
}

type Submission = {
  id: string
  student_id: string
  module_id: number
  submission_url: string | null
  reflection: string
  status: string
  submitted_at: string
  student_name: string
  module_title: string
  xp_reward: number
  badge_name: string | null
}

type District = {
  id: string
  name: string
  class_code: string
}

type StudentDistrict = {
  student_id: string
  district_name: string | null
}

const TJ_CHALLENGES = [
  { id: 'pivot', label: 'Market Pivot', message: 'CHALLENGE: Your target customer just changed their mind. Adjust your MVP pitch in 10 minutes.' },
  { id: 'competitor', label: 'Competitor Strike', message: 'CHALLENGE: A major company just copied your idea. In 5 minutes, explain your unique differentiator.' },
  { id: 'budget', label: 'Budget Cut', message: 'CHALLENGE: You just lost 50% of your budget. What do you cut first and why?' },
  { id: 'viral', label: 'Viral Moment', message: 'CHALLENGE: You have 1 hour to create viral content for your product. What is your strategy?' },
  { id: 'pitch', label: 'Surprise Investor', message: 'CHALLENGE: A surprise investor wants a 60-second pitch — right now. Go!' },
]

const ARENA_NAMES = ['', 'The Spark', 'The Build', 'The Scale', 'The Launch']

function getStatus(lastActive: string | null, createdAt: string): { label: string; color: string; bg: string } {
  const ref = lastActive ?? createdAt
  const days = Math.floor((Date.now() - new Date(ref).getTime()) / 86400000)
  if (days > 14) return { label: 'Needs Support', color: '#FF4D6D', bg: 'rgba(255,77,109,0.08)' }
  if (days > 7) return { label: 'Behind', color: '#FFD60A', bg: 'rgba(255,214,10,0.12)' }
  return { label: 'On Track', color: '#00D4AA', bg: 'rgba(0,212,170,0.08)' }
}

type SortKey = 'name' | 'current_arena' | 'total_xp' | 'last_active' | 'modules_done' | 'status'
type SortDir = 'asc' | 'desc'

// ─── Main Component ─────────────────────────────────────────────────────────────

export default function TeacherDashboard() {
  const supabase = createClient()

  const [district, setDistrict] = useState<District | null>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [pendingSubs, setPendingSubs] = useState<Submission[]>([])
  const [studentDistricts, setStudentDistricts] = useState<StudentDistrict[]>([])
  const [loading, setLoading] = useState(true)

  // Table state
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('total_xp')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [expandedStudentId, setExpandedStudentId] = useState<string | null>(null)

  // Actions state
  const [approvingId, setApprovingId] = useState<string | null>(null)
  const [revisionId, setRevisionId] = useState<string | null>(null)
  const [doneIds, setDoneIds] = useState<Set<string>>(new Set())

  // Class code
  const [copied, setCopied] = useState(false)

  // Tracker Jacker
  const [activeTJ, setActiveTJ] = useState<string | null>(null)
  const [selectedTJ, setSelectedTJ] = useState(TJ_CHALLENGES[0].id)
  const [launchingTJ, setLaunchingTJ] = useState(false)

  // District Manager
  const [newDistrictName, setNewDistrictName] = useState('')
  const [assigningStudentId, setAssigningStudentId] = useState<string | null>(null)
  const [assignTarget, setAssignTarget] = useState('')
  const [districtGroups, setDistrictGroups] = useState<{ name: string; ids: string[] }[]>([])

  // ── Load data ────────────────────────────────────────────────────────────────

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: dist } = await supabase
      .from('districts')
      .select('id, name, class_code')
      .eq('teacher_id', user.id)
      .maybeSingle()

    setDistrict(dist)
    if (!dist) { setLoading(false); return }

    const { data: studentRows } = await supabase
      .from('students')
      .select('id, name, email, total_xp, current_arena, created_at')
      .eq('class_code', dist.class_code)
      .order('total_xp', { ascending: false })

    const ids = (studentRows ?? []).map((s) => s.id)

    // Fetch latest submission per student for last_active + module count
    const { data: subs } = await supabase
      .from('submissions')
      .select('student_id, status, submitted_at, module_id')
      .in('student_id', ids.length ? ids : ['none'])

    // Build per-student stats
    const latestByStudent = new Map<string, string>()
    const doneByStudent = new Map<string, number>()
    for (const sub of subs ?? []) {
      const prev = latestByStudent.get(sub.student_id)
      if (!prev || sub.submitted_at > prev) latestByStudent.set(sub.student_id, sub.submitted_at)
      if (sub.status === 'approved') {
        doneByStudent.set(sub.student_id, (doneByStudent.get(sub.student_id) ?? 0) + 1)
      }
    }

    setStudents(
      (studentRows ?? []).map((s) => ({
        ...s,
        last_active: latestByStudent.get(s.id) ?? null,
        modules_done: doneByStudent.get(s.id) ?? 0,
      }))
    )

    // Fetch pending submissions with joins
    const { data: pending } = await supabase
      .from('submissions')
      .select(`
        id, student_id, module_id, submission_url, reflection, status, submitted_at,
        students ( name ),
        modules ( title, xp_reward, badge_name )
      `)
      .eq('status', 'pending')
      .in('student_id', ids.length ? ids : ['none'])
      .order('submitted_at', { ascending: true })

    setPendingSubs(
      (pending ?? []).map((s: any) => ({
        id: s.id,
        student_id: s.student_id,
        module_id: s.module_id,
        submission_url: s.submission_url,
        reflection: s.reflection,
        status: s.status,
        submitted_at: s.submitted_at,
        student_name: s.students?.name ?? 'Unknown',
        module_title: s.modules?.title ?? `Module ${s.module_id}`,
        xp_reward: s.modules?.xp_reward ?? 0,
        badge_name: s.modules?.badge_name ?? null,
      }))
    )

    // All submissions for expanded row view
    const { data: allSubs } = await supabase
      .from('submissions')
      .select(`id, student_id, module_id, submission_url, reflection, status, submitted_at, modules ( title, xp_reward, badge_name ), students ( name )`)
      .in('student_id', ids.length ? ids : ['none'])
      .order('module_id', { ascending: true })

    setSubmissions(
      (allSubs ?? []).map((s: any) => ({
        id: s.id,
        student_id: s.student_id,
        module_id: s.module_id,
        submission_url: s.submission_url,
        reflection: s.reflection,
        status: s.status,
        submitted_at: s.submitted_at,
        student_name: s.students?.name ?? '',
        module_title: s.modules?.title ?? `Module ${s.module_id}`,
        xp_reward: s.modules?.xp_reward ?? 0,
        badge_name: s.modules?.badge_name ?? null,
      }))
    )

    // Check active tracker jacker
    try {
      const { data: tj } = await supabase
        .from('active_tracker_jacker')
        .select('challenge_id')
        .eq('class_code', dist.class_code)
        .eq('active', true)
        .maybeSingle()
      setActiveTJ(tj?.challenge_id ?? null)
    } catch {
      // table may not exist yet
    }

    setLoading(false)
  }

  useEffect(() => { load() }, []) // eslint-disable-line

  // ── Stats ────────────────────────────────────────────────────────────────────

  const activeThisWeek = students.filter((s) => {
    const ref = s.last_active ?? s.created_at
    return (Date.now() - new Date(ref).getTime()) < 7 * 86400000
  }).length

  const avgXp = students.length
    ? Math.round(students.reduce((sum, s) => sum + s.total_xp, 0) / students.length)
    : 0

  const stats = [
    { label: 'Total Students', value: students.length, icon: Users, color: '#6C3FF5' },
    { label: 'Active This Week', value: activeThisWeek, icon: Zap, color: '#00D4AA' },
    { label: 'Avg Class XP', value: avgXp.toLocaleString(), icon: Zap, color: '#FFD60A' },
    { label: 'Pending Reviews', value: pendingSubs.filter((s) => !doneIds.has(s.id)).length, icon: ClipboardList, color: '#FF4D6D' },
  ]

  // ── Table sort/filter ────────────────────────────────────────────────────────

  const sortedStudents = useMemo(() => {
    const filtered = students.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
    )
    return [...filtered].sort((a, b) => {
      let va: string | number, vb: string | number
      if (sortKey === 'status') {
        const order = { 'On Track': 0, 'Behind': 1, 'Needs Support': 2 }
        va = order[getStatus(a.last_active, a.created_at).label as keyof typeof order] ?? 0
        vb = order[getStatus(b.last_active, b.created_at).label as keyof typeof order] ?? 0
      } else if (sortKey === 'last_active') {
        va = a.last_active ?? a.created_at
        vb = b.last_active ?? b.created_at
      } else if (sortKey === 'name') {
        va = a.name.toLowerCase()
        vb = b.name.toLowerCase()
      } else {
        va = a[sortKey] as number
        vb = b[sortKey] as number
      }
      if (va < vb) return sortDir === 'asc' ? -1 : 1
      if (va > vb) return sortDir === 'asc' ? 1 : -1
      return 0
    })
  }, [students, search, sortKey, sortDir])

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown size={12} className="opacity-30" />
    return sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />
  }

  // ── Submission actions ────────────────────────────────────────────────────────

  async function approve(sub: Submission) {
    setApprovingId(sub.id)
    try {
      const res = await fetch('/api/teacher/approve-submission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ submissionId: sub.id }),
      })
      if (res.ok) setDoneIds(prev => new Set([...prev, sub.id]))
    } catch { /* noop */ }
    setApprovingId(null)
  }

  async function requestRevision(sub: Submission) {
    setRevisionId(sub.id)
    try {
      await supabase.from('submissions').update({ status: 'revision' }).eq('id', sub.id)
      setDoneIds(prev => new Set([...prev, sub.id]))
    } catch { /* noop */ }
    setRevisionId(null)
  }

  // ── Class code ───────────────────────────────────────────────────────────────

  function copyCode() {
    if (!district) return
    navigator.clipboard.writeText(district.class_code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function generateNewCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    const code = 'FG' + Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    if (!district) return
    supabase.from('districts').update({ class_code: code }).eq('id', district.id).then(() => {
      setDistrict({ ...district, class_code: code })
    })
  }

  // ── Tracker Jacker ───────────────────────────────────────────────────────────

  async function launchTJ() {
    if (!district) return
    setLaunchingTJ(true)
    const challenge = TJ_CHALLENGES.find(c => c.id === selectedTJ)!
    try {
      await supabase.from('active_tracker_jacker').upsert({
        class_code: district.class_code,
        challenge_id: challenge.id,
        message: challenge.message,
        active: true,
        launched_at: new Date().toISOString(),
      }, { onConflict: 'class_code' })
      setActiveTJ(challenge.id)
    } catch { /* table may not exist */ }
    setLaunchingTJ(false)
  }

  async function clearTJ() {
    if (!district) return
    try {
      await supabase.from('active_tracker_jacker')
        .update({ active: false })
        .eq('class_code', district.class_code)
      setActiveTJ(null)
    } catch { /* noop */ }
  }

  // ── District Manager ─────────────────────────────────────────────────────────

  function addDistrictGroup() {
    if (!newDistrictName.trim()) return
    setDistrictGroups(prev => [...prev, { name: newDistrictName.trim(), ids: [] }])
    setNewDistrictName('')
  }

  function assignToGroup(studentId: string, groupName: string) {
    setDistrictGroups(prev =>
      prev.map(g => ({
        ...g,
        ids: g.name === groupName
          ? [...new Set([...g.ids, studentId])]
          : g.ids.filter(id => id !== studentId),
      }))
    )
    setAssigningStudentId(null)
  }

  function removeFromGroup(studentId: string, groupName: string) {
    setDistrictGroups(prev =>
      prev.map(g => g.name === groupName ? { ...g, ids: g.ids.filter(id => id !== studentId) } : g)
    )
  }

  function getStudentGroupName(studentId: string) {
    return districtGroups.find(g => g.ids.includes(studentId))?.name ?? null
  }

  const unassignedStudents = students.filter(s => !districtGroups.some(g => g.ids.includes(s.id)))

  // ── Render ───────────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-gray-400 text-sm">
        Loading dashboard...
      </div>
    )
  }

  if (!district) {
    return (
      <div className="max-w-md">
        <h1 className="font-display font-bold text-2xl mb-2" style={{ color: '#1A1A2E' }}>
          Welcome!
        </h1>
        <p className="text-sm mb-6" style={{ color: '#4A4A6A' }}>
          You haven't set up your class yet.
        </p>
        <a
          href="/teacher/setup"
          className="inline-flex items-center gap-2 font-semibold px-5 py-3 rounded-xl text-sm"
          style={{ background: '#6C3FF5', color: '#fff' }}
        >
          Set Up Your Class <ChevronRight size={16} />
        </a>
      </div>
    )
  }

  const visiblePending = pendingSubs.filter(s => !doneIds.has(s.id))

  return (
    <div className="space-y-10 pb-20">

      {/* ── Stats Row ─────────────────────────────────────────────────────── */}
      <div>
        <h1
          className="font-display font-bold mb-5"
          style={{ fontSize: 28, color: '#1A1A2E' }}
        >
          {district.name}
        </h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="rounded-2xl p-5"
              style={{ background: '#F8F5FF', border: '1px solid #E8E4F0' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${color}18` }}
              >
                <Icon size={18} color={color} />
              </div>
              <p
                className="font-display font-bold leading-none mb-1"
                style={{ fontSize: 32, color: '#6C3FF5' }}
              >
                {value}
              </p>
              <p className="text-xs" style={{ color: '#4A4A6A' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Class Progress Table ──────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h2 className="font-display font-bold text-xl" style={{ color: '#1A1A2E' }}>
            Class Progress
          </h2>
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm"
            style={{ background: '#fff', border: '1px solid #E8E4F0' }}
          >
            <Search size={14} color="#4A4A6A" />
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="outline-none bg-transparent text-sm w-44"
              style={{ color: '#1A1A2E' }}
            />
            {search && (
              <button onClick={() => setSearch('')}>
                <X size={13} color="#4A4A6A" />
              </button>
            )}
          </div>
        </div>

        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: '#fff', border: '1px solid #E8E4F0' }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid #E8E4F0', background: '#F8F5FF' }}>
                  {(
                    [
                      { key: 'name', label: 'Student' },
                      { key: 'current_arena', label: 'Arena' },
                      { key: 'total_xp', label: 'XP' },
                      { key: 'last_active', label: 'Last Active' },
                      { key: 'modules_done', label: 'Modules' },
                      { key: 'status', label: 'Status' },
                    ] as { key: SortKey; label: string }[]
                  ).map(({ key, label }) => (
                    <th
                      key={key}
                      className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide cursor-pointer select-none"
                      style={{ color: '#4A4A6A' }}
                      onClick={() => toggleSort(key)}
                    >
                      <span className="flex items-center gap-1.5">
                        {label}
                        <SortIcon col={key} />
                      </span>
                    </th>
                  ))}
                  <th className="px-4 py-3 w-8" />
                </tr>
              </thead>
              <tbody>
                {sortedStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-sm" style={{ color: '#4A4A6A' }}>
                      No students found.
                    </td>
                  </tr>
                ) : (
                  sortedStudents.map((student) => {
                    const status = getStatus(student.last_active, student.created_at)
                    const isExpanded = expandedStudentId === student.id
                    const studentSubs = submissions.filter(s => s.student_id === student.id)
                    const refDate = student.last_active ?? student.created_at
                    const daysAgo = Math.floor((Date.now() - new Date(refDate).getTime()) / 86400000)

                    return [
                      <tr
                        key={student.id}
                        onClick={() => setExpandedStudentId(isExpanded ? null : student.id)}
                        className="cursor-pointer transition-colors"
                        style={{
                          borderBottom: '1px solid #E8E4F0',
                          background: isExpanded ? '#F8F5FF' : 'transparent',
                        }}
                        onMouseEnter={e => { if (!isExpanded) (e.currentTarget as HTMLTableRowElement).style.background = '#FAFAF8' }}
                        onMouseLeave={e => { if (!isExpanded) (e.currentTarget as HTMLTableRowElement).style.background = 'transparent' }}
                      >
                        {/* Student */}
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-xs shrink-0"
                              style={{ background: 'rgba(108,63,245,0.1)', color: '#6C3FF5' }}
                            >
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold" style={{ color: '#1A1A2E' }}>{student.name}</p>
                              <p className="text-xs" style={{ color: '#4A4A6A' }}>{student.email}</p>
                            </div>
                          </div>
                        </td>
                        {/* Arena */}
                        <td className="px-4 py-4 text-xs font-medium" style={{ color: '#4A4A6A' }}>
                          {student.current_arena} · {ARENA_NAMES[student.current_arena]}
                        </td>
                        {/* XP */}
                        <td className="px-4 py-4">
                          <span className="font-display font-bold text-sm" style={{ color: '#6C3FF5' }}>
                            {student.total_xp.toLocaleString()}
                          </span>
                        </td>
                        {/* Last Active */}
                        <td className="px-4 py-4 text-xs" style={{ color: '#4A4A6A' }}>
                          {daysAgo === 0 ? 'Today' : daysAgo === 1 ? 'Yesterday' : `${daysAgo}d ago`}
                        </td>
                        {/* Modules */}
                        <td className="px-4 py-4 text-xs" style={{ color: '#4A4A6A' }}>
                          {student.modules_done}/30
                        </td>
                        {/* Status */}
                        <td className="px-4 py-4">
                          <span
                            className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold"
                            style={{ background: status.bg, color: status.color }}
                          >
                            {status.label}
                          </span>
                        </td>
                        {/* Expand icon */}
                        <td className="px-4 py-4 text-right">
                          {isExpanded
                            ? <ChevronUp size={15} color="#4A4A6A" />
                            : <ChevronDown size={15} color="#4A4A6A" />}
                        </td>
                      </tr>,

                      // Expanded row
                      isExpanded && (
                        <tr key={`${student.id}-expanded`}>
                          <td
                            colSpan={7}
                            className="px-6 pb-5"
                            style={{ background: '#F8F5FF', borderBottom: '1px solid #E8E4F0' }}
                          >
                            <div className="pt-3">
                              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: '#4A4A6A' }}>
                                Submissions — {student.name}
                              </p>
                              {studentSubs.length === 0 ? (
                                <p className="text-xs text-gray-400">No submissions yet.</p>
                              ) : (
                                <div className="space-y-2">
                                  {studentSubs.map(sub => (
                                    <div
                                      key={sub.id}
                                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
                                      style={{ background: '#fff', border: '1px solid #E8E4F0' }}
                                    >
                                      <span
                                        className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold"
                                        style={{
                                          background: sub.status === 'approved' ? 'rgba(0,212,170,0.1)' : sub.status === 'pending' ? 'rgba(255,214,10,0.12)' : 'rgba(255,77,109,0.08)',
                                          color: sub.status === 'approved' ? '#00D4AA' : sub.status === 'pending' ? '#B8980A' : '#FF4D6D',
                                        }}
                                      >
                                        {sub.status}
                                      </span>
                                      <span className="font-medium flex-1" style={{ color: '#1A1A2E' }}>
                                        M{sub.module_id} · {sub.module_title}
                                      </span>
                                      {sub.submission_url && (
                                        <a
                                          href={sub.submission_url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="flex items-center gap-1 text-xs"
                                          style={{ color: '#6C3FF5' }}
                                          onClick={e => e.stopPropagation()}
                                        >
                                          <ExternalLink size={11} />
                                          View
                                        </a>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      ),
                    ]
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Pending Submissions ───────────────────────────────────────────── */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-display font-bold text-xl" style={{ color: '#1A1A2E' }}>
            Pending Submissions
          </h2>
          {visiblePending.length > 0 && (
            <span
              className="text-white text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ background: '#FF4D6D' }}
            >
              {visiblePending.length}
            </span>
          )}
        </div>

        {visiblePending.length === 0 ? (
          <div
            className="rounded-2xl py-12 text-center"
            style={{ background: '#fff', border: '1px solid #E8E4F0' }}
          >
            <ClipboardList size={36} color="#C4BFD4" className="mx-auto mb-2" />
            <p className="text-sm" style={{ color: '#4A4A6A' }}>
              No pending submissions — you're all caught up!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {visiblePending.map(sub => (
              <div
                key={sub.id}
                className="rounded-2xl p-6"
                style={{ background: '#fff', border: '1px solid #E8E4F0' }}
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className="font-semibold" style={{ color: '#1A1A2E' }}>
                      {sub.student_name}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: '#4A4A6A' }}>
                      Module {sub.module_id} · {sub.module_title} · {sub.xp_reward} XP
                    </p>
                  </div>
                  {sub.submission_url && (
                    <a
                      href={sub.submission_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold"
                      style={{ color: '#6C3FF5' }}
                    >
                      <ExternalLink size={13} />
                      View Work
                    </a>
                  )}
                </div>

                {sub.reflection && (
                  <div
                    className="mt-4 px-4 py-3 rounded-xl text-sm"
                    style={{ background: '#F8F5FF', color: '#1A1A2E', lineHeight: 1.6 }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#4A4A6A' }}>
                      Reflection
                    </p>
                    <p>{sub.reflection}</p>
                  </div>
                )}

                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => approve(sub)}
                    disabled={approvingId === sub.id}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-50"
                    style={{ background: '#00D4AA', color: '#fff' }}
                  >
                    {approvingId === sub.id ? 'Approving...' : `Approve + Award ${sub.xp_reward} XP`}
                  </button>
                  <button
                    onClick={() => requestRevision(sub)}
                    disabled={revisionId === sub.id}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-50"
                    style={{ background: 'transparent', border: '1.5px solid #E8E4F0', color: '#4A4A6A' }}
                  >
                    {revisionId === sub.id ? 'Sending...' : 'Request Revision'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Two Column: Class Code + Tracker Jacker ─────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Class Code */}
        <section
          className="rounded-2xl p-6"
          style={{ background: '#fff', border: '1px solid #E8E4F0' }}
        >
          <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#1A1A2E' }}>
            Class Code
          </h2>
          <div
            className="rounded-xl px-5 py-4 mb-4"
            style={{ background: 'rgba(108,63,245,0.05)', border: '1px solid rgba(108,63,245,0.15)' }}
          >
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: '#4A4A6A' }}>
              Current Code
            </p>
            <p className="font-display font-bold tracking-widest" style={{ fontSize: 36, color: '#6C3FF5' }}>
              {district.class_code}
            </p>
            <p className="text-xs mt-2" style={{ color: '#4A4A6A' }}>
              {students.length} student{students.length !== 1 ? 's' : ''} joined with this code
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={copyCode}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity"
              style={{ background: '#6C3FF5', color: '#fff' }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
            <button
              onClick={generateNewCode}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
              style={{ background: 'transparent', border: '1.5px solid #E8E4F0', color: '#4A4A6A' }}
            >
              <RefreshCw size={14} />
              Generate New Code
            </button>
          </div>
        </section>

        {/* Tracker Jacker Launcher */}
        <section
          className="rounded-2xl p-6"
          style={{ background: '#fff', border: '1px solid #E8E4F0' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Shield size={18} color="#FF4D6D" />
            <h2 className="font-display font-bold text-xl" style={{ color: '#1A1A2E' }}>
              Tracker Jacker
            </h2>
          </div>

          {activeTJ && (
            <div
              className="rounded-xl px-4 py-3 mb-4 flex items-center justify-between gap-3"
              style={{ background: 'rgba(255,77,109,0.06)', border: '1px solid rgba(255,77,109,0.2)' }}
            >
              <div>
                <p className="text-xs font-semibold" style={{ color: '#FF4D6D' }}>ACTIVE</p>
                <p className="text-sm font-medium mt-0.5" style={{ color: '#1A1A2E' }}>
                  {TJ_CHALLENGES.find(c => c.id === activeTJ)?.label ?? activeTJ}
                </p>
              </div>
              <button
                onClick={clearTJ}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                style={{ background: '#FF4D6D', color: '#fff' }}
              >
                Reset
              </button>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: '#4A4A6A' }}>
                Select Challenge
              </label>
              <select
                value={selectedTJ}
                onChange={e => setSelectedTJ(e.target.value)}
                className="w-full rounded-xl border px-3 py-2.5 text-sm focus:outline-none"
                style={{ borderColor: '#E8E4F0', color: '#1A1A2E', background: '#fff' }}
              >
                {TJ_CHALLENGES.map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: '#4A4A6A' }}>
              {TJ_CHALLENGES.find(c => c.id === selectedTJ)?.message}
            </p>
            <button
              onClick={launchTJ}
              disabled={launchingTJ}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-opacity disabled:opacity-50"
              style={{ background: '#FF4D6D', color: '#fff' }}
            >
              <AlertTriangle size={15} />
              {launchingTJ ? 'Launching...' : 'Launch Tracker Jacker'}
            </button>
          </div>
        </section>
      </div>

      {/* ── District Manager ──────────────────────────────────────────────── */}
      <section>
        <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#1A1A2E' }}>
          District Manager
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Create district group */}
          <div
            className="rounded-2xl p-5"
            style={{ background: '#fff', border: '1px solid #E8E4F0' }}
          >
            <p className="text-sm font-semibold mb-3" style={{ color: '#1A1A2E' }}>Create Group</p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Group name..."
                value={newDistrictName}
                onChange={e => setNewDistrictName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addDistrictGroup()}
                className="flex-1 rounded-xl border px-3 py-2 text-sm focus:outline-none"
                style={{ borderColor: '#E8E4F0', color: '#1A1A2E' }}
              />
              <button
                onClick={addDistrictGroup}
                className="px-3 py-2 rounded-xl text-sm font-semibold"
                style={{ background: '#6C3FF5', color: '#fff' }}
              >
                +
              </button>
            </div>

            {/* Unassigned students */}
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: '#4A4A6A' }}>
                Unassigned ({unassignedStudents.length})
              </p>
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {unassignedStudents.map(s => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-sm"
                    style={{ background: '#F8F5FF' }}
                  >
                    <span style={{ color: '#1A1A2E' }}>{s.name}</span>
                    {districtGroups.length > 0 && (
                      <select
                        value=""
                        onChange={e => e.target.value && assignToGroup(s.id, e.target.value)}
                        className="text-xs rounded-lg border px-2 py-1 focus:outline-none"
                        style={{ borderColor: '#E8E4F0', color: '#4A4A6A' }}
                      >
                        <option value="">Assign...</option>
                        {districtGroups.map(g => (
                          <option key={g.name} value={g.name}>{g.name}</option>
                        ))}
                      </select>
                    )}
                  </div>
                ))}
                {unassignedStudents.length === 0 && (
                  <p className="text-xs text-gray-400 text-center py-2">All assigned!</p>
                )}
              </div>
            </div>
          </div>

          {/* District groups */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {districtGroups.length === 0 && (
              <div
                className="sm:col-span-2 rounded-2xl py-10 text-center text-sm"
                style={{ background: '#F8F5FF', border: '1px dashed #C4BFD4', color: '#4A4A6A' }}
              >
                Create a group to start organizing students into districts.
              </div>
            )}
            {districtGroups.map(group => {
              const groupStudents = students.filter(s => group.ids.includes(s.id))
              const groupXP = groupStudents.reduce((sum, s) => sum + s.total_xp, 0)
              return (
                <div
                  key={group.name}
                  className="rounded-2xl p-5"
                  style={{ background: '#fff', border: '1px solid #E8E4F0' }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-display font-bold text-base" style={{ color: '#1A1A2E' }}>
                      {group.name}
                    </p>
                    <span className="text-xs font-semibold" style={{ color: '#6C3FF5' }}>
                      {groupXP.toLocaleString()} XP
                    </span>
                  </div>
                  <p className="text-xs mb-3" style={{ color: '#4A4A6A' }}>
                    {groupStudents.length} member{groupStudents.length !== 1 ? 's' : ''}
                  </p>
                  <div className="space-y-1.5">
                    {groupStudents.map(s => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-sm"
                        style={{ background: '#F8F5FF' }}
                      >
                        <span style={{ color: '#1A1A2E' }}>{s.name}</span>
                        <button
                          onClick={() => removeFromGroup(s.id, group.name)}
                          className="text-xs"
                          style={{ color: '#FF4D6D' }}
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                    {groupStudents.length === 0 && (
                      <p className="text-xs text-gray-400 text-center py-2">Empty group</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

    </div>
  )
}
