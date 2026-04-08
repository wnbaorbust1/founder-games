import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ active: false })

    // Get student's class code
    const { data: student } = await supabase
      .from('students')
      .select('class_code')
      .eq('id', user.id)
      .maybeSingle()

    if (!student?.class_code) return NextResponse.json({ active: false })

    const { data: tj } = await supabase
      .from('active_tracker_jacker')
      .select('challenge_id, message, launched_at')
      .eq('class_code', student.class_code)
      .eq('active', true)
      .maybeSingle()

    if (!tj) return NextResponse.json({ active: false })

    return NextResponse.json({
      active: true,
      challengeId: tj.challenge_id,
      message: tj.message,
      launchedAt: tj.launched_at,
    })
  } catch {
    // Table may not exist yet
    return NextResponse.json({ active: false })
  }
}
