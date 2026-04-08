import { redirect } from 'next/navigation'
import { Users } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { MODULES } from '@/lib/modules-data'

export default async function StudentsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: district } = await supabase
    .from('districts')
    .select('class_code')
    .eq('teacher_id', user.id)
    .maybeSingle()

  if (!district) redirect('/teacher/setup')

  const { data: students } = await supabase
    .from('students')
    .select('id, name, email, total_xp, current_arena, created_at')
    .eq('class_code', district.class_code)
    .order('total_xp', { ascending: false })

  const studentIds = (students ?? []).map((s) => s.id)

  const { data: submissions } = await supabase
    .from('submissions')
    .select('student_id, status')
    .in('student_id', studentIds.length ? studentIds : ['none'])

  // Count completed missions per student
  const completedByStudent = new Map<string, number>()
  for (const sub of submissions ?? []) {
    if (sub.status === 'approved') {
      completedByStudent.set(sub.student_id, (completedByStudent.get(sub.student_id) ?? 0) + 1)
    }
  }

  const arenaNames = ['', 'The Spark', 'The Build', 'The Scale', 'The Launch']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-fg-dark">Students</h1>
        <p className="mt-1 text-sm text-fg-mid">
          {students?.length ?? 0} founder{students?.length === 1 ? '' : 's'} in your class
        </p>
      </div>

      {!students?.length ? (
        <div className="bg-white rounded-2xl border border-fg-lavender py-16 text-center text-fg-mid">
          <Users size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No students yet. Share your class code to get started.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-fg-lavender overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-fg-lavender bg-fg-bg">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-fg-mid uppercase tracking-wide">
                    Founder
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-fg-mid uppercase tracking-wide">
                    Arena
                  </th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-fg-mid uppercase tracking-wide">
                    XP
                  </th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-fg-mid uppercase tracking-wide">
                    Missions
                  </th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-fg-mid uppercase tracking-wide">
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-fg-lavender">
                {students.map((student, i) => {
                  const completed = completedByStudent.get(student.id) ?? 0
                  const pct = Math.round((completed / MODULES.length) * 100)

                  return (
                    <tr key={student.id} className="hover:bg-fg-bg transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-fg-primary/10 flex items-center justify-center font-display font-bold text-fg-primary text-xs shrink-0">
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-fg-dark">
                              {i === 0 && <span className="mr-1">🥇</span>}
                              {student.name}
                            </p>
                            <p className="text-xs text-fg-mid">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs font-semibold text-fg-mid">
                          {student.current_arena} · {arenaNames[student.current_arena]}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className="font-display font-bold text-fg-primary">
                          {student.total_xp.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right text-fg-mid">
                        {completed}/{MODULES.length}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 justify-end">
                          <div className="w-20 h-2 rounded-full bg-fg-lavender overflow-hidden">
                            <div
                              className="h-full bg-fg-primary rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs text-fg-mid w-8 text-right">{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
