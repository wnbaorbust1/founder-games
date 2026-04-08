'use client'

import { useState, useTransition } from 'react'
import { CheckCircle, RotateCcw, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { approveSubmission, requestRevision } from '@/lib/actions'

type Props = {
  submission: {
    id: string
    submission_url: string
    reflection: string
    submitted_at: string
    status: string
    students: { name: string; email: string } | null
    modules: { id: number; title: string; arena: number; xp_reward: number; badge_name: string } | null
  }
}

export default function ReviewCard({ submission: sub }: Props) {
  const [isPending, startTransition] = useTransition()
  const [done, setDone] = useState<'approved' | 'revision' | null>(
    sub.status !== 'pending' ? (sub.status as 'approved' | 'revision') : null
  )
  const [showNoteInput, setShowNoteInput] = useState(false)
  const [teacherNote, setTeacherNote] = useState('')

  function approve() {
    startTransition(async () => {
      await approveSubmission(sub.id)
      setDone('approved')
    })
  }

  function revision() {
    startTransition(async () => {
      await requestRevision(sub.id, teacherNote.trim() || undefined)
      setDone('revision')
    })
  }

  return (
    <div className={`bg-white rounded-2xl border overflow-hidden transition-all ${
      done === 'approved' ? 'border-fg-teal/40 opacity-70' :
      done === 'revision' ? 'border-fg-red/40 opacity-70' :
      'border-fg-lavender'
    }`}>
      {/* Header */}
      <div className="px-5 py-4 border-b border-fg-lavender flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-fg-dark text-sm">{sub.students?.name ?? 'Unknown'}</p>
          <p className="text-xs text-fg-mid">{sub.students?.email}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs font-semibold text-fg-dark">
            M{sub.modules?.id} · {sub.modules?.title}
          </p>
          <p className="text-xs text-fg-mid mt-0.5">
            Arena {sub.modules?.arena} · +{sub.modules?.xp_reward} XP · {sub.modules?.badge_name}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-4 space-y-3">
        {sub.submission_url && (
          <div>
            <p className="text-xs font-semibold text-fg-mid uppercase tracking-wide mb-1">
              Submitted Work
            </p>
            <a
              href={sub.submission_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-fg-primary hover:underline font-medium"
            >
              <ExternalLink size={13} />
              {sub.submission_url.length > 60
                ? sub.submission_url.slice(0, 60) + '…'
                : sub.submission_url}
            </a>
          </div>
        )}

        {sub.reflection && (
          <div>
            <p className="text-xs font-semibold text-fg-mid uppercase tracking-wide mb-1">
              Reflection
            </p>
            <p className="text-sm text-fg-dark whitespace-pre-wrap leading-relaxed">
              {sub.reflection}
            </p>
          </div>
        )}

        <p className="text-xs text-fg-mid">
          Submitted {new Date(sub.submitted_at).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
          })}
        </p>
      </div>

      {/* Actions */}
      <div className="px-5 py-4 bg-fg-bg space-y-3">
        {done ? (
          <p className={`text-sm font-semibold flex items-center gap-2 ${
            done === 'approved' ? 'text-fg-teal' : 'text-fg-red'
          }`}>
            {done === 'approved' ? <CheckCircle size={16} /> : <RotateCcw size={16} />}
            {done === 'approved'
              ? `Approved — +${sub.modules?.xp_reward} XP awarded, email sent`
              : 'Revision requested — student notified by email'}
          </p>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <button
                onClick={approve}
                disabled={isPending}
                className="flex items-center gap-2 bg-fg-teal text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <CheckCircle size={15} />
                Approve + Award XP
              </button>
              <button
                onClick={() => setShowNoteInput((v) => !v)}
                disabled={isPending}
                className="flex items-center gap-1.5 border border-fg-red text-fg-red text-sm font-semibold px-4 py-2 rounded-xl hover:bg-fg-red/5 transition-colors disabled:opacity-50"
              >
                <RotateCcw size={15} />
                Request Revision
                {showNoteInput ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>
            </div>

            {showNoteInput && (
              <div className="space-y-2">
                <textarea
                  value={teacherNote}
                  onChange={(e) => setTeacherNote(e.target.value)}
                  placeholder="Optional feedback for the student (sent in the email)..."
                  rows={3}
                  className="w-full rounded-xl border border-fg-lavender px-3 py-2.5 text-sm text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:ring-2 focus:ring-fg-primary/30 resize-none"
                />
                <button
                  onClick={revision}
                  disabled={isPending}
                  className="text-sm font-semibold px-4 py-2 rounded-xl bg-fg-red text-white hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isPending ? 'Sending...' : 'Send Revision Request'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
