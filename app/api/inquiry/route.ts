import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      first_name,
      last_name,
      email,
      phone,
      school_district,
      role,
      delivery_format,
      student_estimate,
      how_heard,
      message,
    } = body

    // Save to Supabase
    const { error: dbError } = await supabase.from('inquiries').insert({
      first_name,
      last_name,
      email,
      phone,
      school_district,
      role,
      delivery_format,
      student_estimate,
      how_heard,
      message,
    })

    if (dbError) {
      console.error('DB error:', dbError)
      return NextResponse.json({ error: 'Failed to save inquiry.' }, { status: 500 })
    }

    // Send notification email via Resend
    await resend.emails.send({
      from: 'The Founder Games <noreply@foundergames.co>',
      to: 'samantha@danielslegacygroup.com',
      subject: `New Proposal Request — ${first_name} ${last_name} (${school_district})`,
      html: `
        <h2>New Proposal Request</h2>
        <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;width:100%">
          <tr><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">Name</td><td style="padding:6px 12px">${first_name} ${last_name}</td></tr>
          <tr style="background:#F8F5FF"><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">Email</td><td style="padding:6px 12px">${email}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">Phone</td><td style="padding:6px 12px">${phone}</td></tr>
          <tr style="background:#F8F5FF"><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">School / District</td><td style="padding:6px 12px">${school_district}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">Role</td><td style="padding:6px 12px">${role}</td></tr>
          <tr style="background:#F8F5FF"><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">Delivery Format</td><td style="padding:6px 12px">${delivery_format}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">Estimated Students</td><td style="padding:6px 12px">${student_estimate}</td></tr>
          <tr style="background:#F8F5FF"><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5">How They Heard</td><td style="padding:6px 12px">${how_heard}</td></tr>
          <tr><td style="padding:6px 12px;font-weight:bold;color:#6C3FF5" valign="top">Message</td><td style="padding:6px 12px">${message}</td></tr>
        </table>
      `,
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('Inquiry error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
