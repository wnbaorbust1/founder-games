'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { MODULES } from '@/lib/modules-data'
import { sendApprovalEmail, sendRevisionEmail } from '@/lib/email'

export async function approveSubmission(submissionId: string) {
  const supabase = await createClient()

  // Fetch submission + student contact info
  const { data: sub, error: subErr } = await supabase
    .from('submissions')
    .select('student_id, module_id, xp_earned, students ( name, email )')
    .eq('id', submissionId)
    .single()

  if (subErr || !sub) throw new Error('Submission not found')

  const mod = MODULES.find((m) => m.id === sub.module_id)
  if (!mod) throw new Error('Module not found')

  const xp = mod.xp_reward
  const student = sub.students as unknown as { name: string; email: string } | null

  // 1. Mark approved
  await supabase
    .from('submissions')
    .update({ status: 'approved', xp_earned: xp })
    .eq('id', submissionId)

  // 2. Award badge
  await supabase.from('badges').upsert({
    student_id: sub.student_id,
    module_id: sub.module_id,
    badge_name: mod.badge_name,
  }, { onConflict: 'student_id,module_id' })

  // 3. Increment student XP
  await supabase.rpc('increment_student_xp', {
    p_student_id: sub.student_id,
    p_xp: xp,
  })

  // 4. Advance arena if all arena modules are approved
  const { data: approved } = await supabase
    .from('submissions')
    .select('module_id')
    .eq('student_id', sub.student_id)
    .eq('status', 'approved')

  const approvedIds = new Set((approved ?? []).map((s) => s.module_id))
  approvedIds.add(sub.module_id)

  const { data: studentRow } = await supabase
    .from('students')
    .select('current_arena')
    .eq('id', sub.student_id)
    .single()

  if (studentRow) {
    const currentArenaModules = MODULES.filter((m) => m.arena === studentRow.current_arena)
    const allDone = currentArenaModules.every((m) => approvedIds.has(m.id))
    if (allDone && studentRow.current_arena < 4) {
      await supabase
        .from('students')
        .update({ current_arena: studentRow.current_arena + 1 })
        .eq('id', sub.student_id)
    }
  }

  // 5. Send approval email (non-blocking)
  if (student?.email) {
    sendApprovalEmail({
      studentEmail: student.email,
      studentName: student.name,
      moduleId: sub.module_id,
      moduleTitle: mod.title,
      xpAwarded: xp,
      badgeName: mod.badge_name ?? null,
    }).catch((err) => console.error('Approval email failed:', err))
  }

  revalidatePath('/teacher/submissions')
  revalidatePath('/teacher/students')
  revalidatePath('/teacher')
}

export async function requestRevision(submissionId: string, teacherNote?: string) {
  const supabase = await createClient()

  // Fetch submission + student contact info
  const { data: sub } = await supabase
    .from('submissions')
    .select('student_id, module_id, students ( name, email )')
    .eq('id', submissionId)
    .single()

  await supabase
    .from('submissions')
    .update({ status: 'revision' })
    .eq('id', submissionId)

  // Send revision email (non-blocking)
  if (sub) {
    const student = sub.students as unknown as { name: string; email: string } | null
    const mod = MODULES.find((m) => m.id === sub.module_id)
    if (student?.email && mod) {
      sendRevisionEmail({
        studentEmail: student.email,
        studentName: student.name,
        moduleId: sub.module_id,
        moduleTitle: mod.title,
        teacherNote,
      }).catch((err) => console.error('Revision email failed:', err))
    }
  }

  revalidatePath('/teacher/submissions')
}

export async function createDistrict(name: string, classCode: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { error } = await supabase.from('districts').insert({
    name,
    class_code: classCode.toUpperCase(),
    teacher_id: user.id,
    total_xp: 0,
  })

  if (error) throw new Error(error.message)

  revalidatePath('/teacher/setup')
  revalidatePath('/teacher')
}
