import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { MODULES } from '@/lib/modules-data'
import { sendApprovalEmail } from '@/lib/email'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Must be a teacher
    const { data: teacher } = await supabase
      .from('teachers')
      .select('id')
      .eq('id', user.id)
      .maybeSingle()
    if (!teacher) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    const { submissionId } = await req.json()
    if (!submissionId) return NextResponse.json({ error: 'Missing submissionId' }, { status: 400 })

    // Fetch submission + student email in one query
    const { data: sub } = await supabase
      .from('submissions')
      .select('student_id, module_id, status, students ( name, email )')
      .eq('id', submissionId)
      .single()

    if (!sub) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (sub.status === 'approved') return NextResponse.json({ error: 'Already approved' }, { status: 409 })

    const mod = MODULES.find((m) => m.id === sub.module_id)
    if (!mod) return NextResponse.json({ error: 'Module not found' }, { status: 404 })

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

    // 3. Increment XP
    await supabase.rpc('increment_student_xp', {
      p_student_id: sub.student_id,
      p_xp: xp,
    })

    // 4. Advance arena if all arena modules done
    const { data: approvedSubs } = await supabase
      .from('submissions')
      .select('module_id')
      .eq('student_id', sub.student_id)
      .eq('status', 'approved')

    const approvedIds = new Set([...(approvedSubs ?? []).map((s) => s.module_id), sub.module_id])

    const { data: studentRow } = await supabase
      .from('students')
      .select('current_arena')
      .eq('id', sub.student_id)
      .single()

    if (studentRow && studentRow.current_arena < 4) {
      const arenaModules = MODULES.filter((m) => m.arena === studentRow.current_arena)
      if (arenaModules.every((m) => approvedIds.has(m.id))) {
        await supabase
          .from('students')
          .update({ current_arena: studentRow.current_arena + 1 })
          .eq('id', sub.student_id)
      }
    }

    // 5. Send approval email (non-blocking — don't fail the request if email fails)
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

    return NextResponse.json({ success: true, xpAwarded: xp })
  } catch (err) {
    console.error('approve-submission error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
