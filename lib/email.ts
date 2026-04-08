import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM = 'The Founder Games <noreply@foundergames.co>'
const DASHBOARD_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://foundergames.co'

// ─── Approval notification ────────────────────────────────────────────────────

type ApprovalEmailOptions = {
  studentEmail: string
  studentName: string
  moduleId: number
  moduleTitle: string
  xpAwarded: number
  badgeName: string | null
}

export async function sendApprovalEmail({
  studentEmail,
  studentName,
  moduleId,
  moduleTitle,
  xpAwarded,
  badgeName,
}: ApprovalEmailOptions) {
  const firstName = studentName.split(' ')[0]

  const badgeHtml = badgeName
    ? `
      <tr>
        <td align="center" style="padding: 0 0 24px;">
          <div style="display:inline-block;background:rgba(255,214,10,0.12);border:2px solid #FFD60A;border-radius:50%;width:56px;height:56px;line-height:56px;font-size:28px;text-align:center;">
            🏅
          </div>
          <p style="margin:8px 0 0;font-family:sans-serif;font-size:14px;font-weight:700;color:#FFD60A;">
            ${badgeName} Badge Unlocked!
          </p>
        </td>
      </tr>`
    : ''

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#F8F5FF;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F5FF;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:20px;overflow:hidden;border:1px solid #E8E4F0;">

          <!-- Header band -->
          <tr>
            <td style="background:linear-gradient(135deg,#6C3FF5 0%,#4A2FA0 100%);padding:32px 40px;text-align:center;">
              <p style="margin:0;font-family:sans-serif;font-size:12px;font-weight:700;letter-spacing:3px;color:rgba(255,255,255,0.6);text-transform:uppercase;">
                The Founder Games
              </p>
              <h1 style="margin:8px 0 0;font-family:sans-serif;font-size:32px;font-weight:900;color:#00D4AA;letter-spacing:-1px;">
                +${xpAwarded} XP
              </h1>
              <p style="margin:6px 0 0;font-family:sans-serif;font-size:15px;color:rgba(255,255,255,0.85);">
                Mission Approved!
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <table width="100%" cellpadding="0" cellspacing="0">

                <!-- Badge (if earned) -->
                ${badgeHtml}

                <!-- Message -->
                <tr>
                  <td style="font-family:sans-serif;font-size:16px;color:#1A1A2E;padding-bottom:16px;">
                    Hey <strong>${firstName}</strong>,
                  </td>
                </tr>
                <tr>
                  <td style="font-family:sans-serif;font-size:15px;color:#4A4A6A;line-height:1.65;padding-bottom:24px;">
                    Your teacher just approved your submission for
                    <strong style="color:#1A1A2E;">Module ${moduleId} — ${moduleTitle}</strong>.
                    You've earned <strong style="color:#6C3FF5;">${xpAwarded} XP</strong>${badgeName ? ` and unlocked the <strong style="color:#FFD60A;">${badgeName} Badge</strong>` : ''}.
                    Keep going — every mission brings you closer to victory.
                  </td>
                </tr>

                <!-- XP pill -->
                <tr>
                  <td align="center" style="padding-bottom:28px;">
                    <div style="display:inline-block;background:rgba(108,63,245,0.08);border:1.5px solid rgba(108,63,245,0.2);border-radius:12px;padding:14px 28px;">
                      <p style="margin:0;font-family:sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;color:#6C3FF5;text-transform:uppercase;margin-bottom:4px;">
                        XP Awarded
                      </p>
                      <p style="margin:0;font-family:sans-serif;font-size:28px;font-weight:900;color:#6C3FF5;">
                        +${xpAwarded}
                      </p>
                    </div>
                  </td>
                </tr>

                <!-- CTA -->
                <tr>
                  <td align="center" style="padding-bottom:8px;">
                    <a
                      href="${DASHBOARD_URL}/dashboard"
                      style="display:inline-block;background:#6C3FF5;color:#fff;font-family:sans-serif;font-size:14px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:12px;"
                    >
                      Continue Your Journey →
                    </a>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F8F5FF;padding:20px 40px;text-align:center;border-top:1px solid #E8E4F0;">
              <p style="margin:0;font-family:sans-serif;font-size:12px;color:#9CA3AF;">
                The Founder Games · Powered by Daniels Legacy Group
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `

  await resend.emails.send({
    from: FROM,
    to: studentEmail,
    subject: `+${xpAwarded} XP — Module ${moduleId} Approved! ${badgeName ? `🏅 ${badgeName} Badge Unlocked` : ''}`,
    html,
  })
}

// ─── Revision request notification ───────────────────────────────────────────

type RevisionEmailOptions = {
  studentEmail: string
  studentName: string
  moduleId: number
  moduleTitle: string
  teacherNote?: string
}

export async function sendRevisionEmail({
  studentEmail,
  studentName,
  moduleId,
  moduleTitle,
  teacherNote,
}: RevisionEmailOptions) {
  const firstName = studentName.split(' ')[0]

  const noteHtml = teacherNote
    ? `<tr><td style="background:#FFF9E6;border-left:3px solid #FFD60A;padding:12px 16px;border-radius:0 8px 8px 0;font-family:sans-serif;font-size:14px;color:#1A1A2E;line-height:1.6;margin-bottom:24px;">${teacherNote}</td></tr><tr><td style="height:24px;"></td></tr>`
    : ''

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:#F8F5FF;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F5FF;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:20px;overflow:hidden;border:1px solid #E8E4F0;">

          <tr>
            <td style="background:linear-gradient(135deg,#FFD60A 0%,#F59E0B 100%);padding:32px 40px;text-align:center;">
              <p style="margin:0;font-family:sans-serif;font-size:12px;font-weight:700;letter-spacing:3px;color:rgba(26,26,46,0.6);text-transform:uppercase;">
                The Founder Games
              </p>
              <h1 style="margin:8px 0 0;font-family:sans-serif;font-size:26px;font-weight:900;color:#1A1A2E;">
                Revision Requested
              </h1>
              <p style="margin:6px 0 0;font-family:sans-serif;font-size:14px;color:rgba(26,26,46,0.7);">
                Module ${moduleId} — ${moduleTitle}
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-family:sans-serif;font-size:16px;color:#1A1A2E;padding-bottom:16px;">
                    Hey <strong>${firstName}</strong>,
                  </td>
                </tr>
                <tr>
                  <td style="font-family:sans-serif;font-size:15px;color:#4A4A6A;line-height:1.65;padding-bottom:24px;">
                    Your teacher reviewed your submission for
                    <strong style="color:#1A1A2E;">Module ${moduleId} — ${moduleTitle}</strong>
                    and has asked for a revision. This isn't a setback — it's part of the process. Great founders iterate.
                  </td>
                </tr>
                ${noteHtml}
                <tr>
                  <td align="center">
                    <a
                      href="${DASHBOARD_URL}/dashboard/module/${moduleId}"
                      style="display:inline-block;background:#6C3FF5;color:#fff;font-family:sans-serif;font-size:14px;font-weight:700;text-decoration:none;padding:14px 32px;border-radius:12px;"
                    >
                      Revise &amp; Resubmit →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="background:#F8F5FF;padding:20px 40px;text-align:center;border-top:1px solid #E8E4F0;">
              <p style="margin:0;font-family:sans-serif;font-size:12px;color:#9CA3AF;">
                The Founder Games · Powered by Daniels Legacy Group
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `

  await resend.emails.send({
    from: FROM,
    to: studentEmail,
    subject: `Revision needed — Module ${moduleId}: ${moduleTitle}`,
    html,
  })
}
