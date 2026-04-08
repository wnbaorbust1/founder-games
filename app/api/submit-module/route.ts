import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { MODULES } from '@/lib/modules-data'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()

    // Auth check
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { moduleId, submissionUrl, reflection } = await req.json()

    if (!moduleId || !reflection?.trim()) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    const mod = MODULES.find((m) => m.id === Number(moduleId))
    if (!mod) return NextResponse.json({ error: 'Module not found.' }, { status: 404 })

    // Check for existing submission
    const { data: existing } = await supabase
      .from('submissions')
      .select('id, status')
      .eq('student_id', user.id)
      .eq('module_id', mod.id)
      .maybeSingle()

    if (existing?.status === 'approved') {
      return NextResponse.json({ error: 'Already approved.' }, { status: 409 })
    }

    // Upsert submission as pending (teacher approves for real XP)
    if (existing) {
      await supabase
        .from('submissions')
        .update({ submission_url: submissionUrl, reflection, status: 'pending' })
        .eq('id', existing.id)
    } else {
      await supabase.from('submissions').insert({
        student_id: user.id,
        module_id: mod.id,
        submission_url: submissionUrl,
        reflection,
        xp_earned: mod.xp_reward,
        status: 'pending',
      })
    }

    // Return pending XP (awarded when teacher approves)
    return NextResponse.json({
      success: true,
      pendingXp: mod.xp_reward,
      badgeName: mod.badge_name,
      moduleTitle: mod.title,
    })
  } catch (err) {
    console.error('submit-module error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
