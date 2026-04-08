import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import ReviewCard from '@/components/ReviewCard'
import { ClipboardList } from 'lucide-react'

export default async function SubmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) {
  const { filter = 'pending' } = await searchParams

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: district } = await supabase
    .from('districts')
    .select('class_code')
    .eq('teacher_id', user.id)
    .maybeSingle()

  if (!district) redirect('/teacher/setup')

  const { data: studentRows } = await supabase
    .from('students')
    .select('id')
    .eq('class_code', district.class_code)

  const studentIds = (studentRows ?? []).map((s) => s.id)

  let query = supabase
    .from('submissions')
    .select(`
      id, submission_url, reflection, submitted_at, status,
      students ( name, email ),
      modules ( id, title, arena, xp_reward, badge_name )
    `)
    .in('student_id', studentIds.length ? studentIds : ['none'])
    .order('submitted_at', { ascending: false })

  if (filter !== 'all') {
    query = query.eq('status', filter)
  }

  const { data: submissions } = await query

  const tabs = [
    { label: 'Pending', value: 'pending' },
    { label: 'All',     value: 'all'     },
    { label: 'Approved',value: 'approved'},
    { label: 'Revision',value: 'revision'},
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-fg-dark">Submissions</h1>
        <p className="mt-1 text-sm text-fg-mid">Review student work and award XP.</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <a
            key={tab.value}
            href={`/teacher/submissions?filter=${tab.value}`}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              filter === tab.value
                ? 'bg-fg-primary text-white'
                : 'bg-white border border-fg-lavender text-fg-mid hover:border-fg-primary hover:text-fg-primary'
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>

      {/* Submission list */}
      {!submissions?.length ? (
        <div className="bg-white rounded-2xl border border-fg-lavender py-16 text-center text-fg-mid">
          <ClipboardList size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No {filter === 'all' ? '' : filter} submissions yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map((sub) => (
            <ReviewCard key={sub.id} submission={sub as unknown as Parameters<typeof ReviewCard>[0]['submission']} />
          ))}
        </div>
      )}
    </div>
  )
}
