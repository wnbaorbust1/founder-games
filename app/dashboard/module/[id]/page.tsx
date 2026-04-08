import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { MODULES } from '@/lib/modules-data'
import { MODULE_CONTENT } from '@/lib/module-content'
import ModuleView from './ModuleView'

const ARENA_COLORS: Record<number, string> = {
  1: '#00D4AA',
  2: '#6C3FF5',
  3: '#FF4D6D',
  4: '#FFD60A',
}

const ARENA_LABELS: Record<number, string> = {
  1: 'The Reaping',
  2: 'Training Center',
  3: 'The Arena',
  4: 'Victory Tour',
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const moduleId = parseInt(id, 10)

  const mod = MODULES.find((m) => m.id === moduleId)
  if (!mod) notFound()

  const content = MODULE_CONTENT[moduleId]
  if (!content) notFound()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: submission } = await supabase
    .from('submissions')
    .select('id, status, submission_url, reflection')
    .eq('student_id', user.id)
    .eq('module_id', moduleId)
    .maybeSingle()

  return (
    <ModuleView
      mod={mod}
      content={content}
      userId={user.id}
      existing={submission}
      arenaColor={ARENA_COLORS[mod.arena]}
      arenaLabel={ARENA_LABELS[mod.arena]}
    />
  )
}
