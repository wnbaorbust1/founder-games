'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Props = {
  moduleId: number
  studentId: string
  xpReward: number
  existingSubmission?: {
    id: string
    submission_url: string
    reflection: string
    status: string
  } | null
}

export default function SubmissionForm({
  moduleId,
  studentId,
  xpReward,
  existingSubmission,
}: Props) {
  const router = useRouter()
  const supabase = createClient()
  const isRevision = existingSubmission?.status === 'revision'

  const [url, setUrl] = useState(existingSubmission?.submission_url ?? '')
  const [reflection, setReflection] = useState(existingSubmission?.reflection ?? '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (existingSubmission) {
      // Update existing submission
      const { error } = await supabase
        .from('submissions')
        .update({ submission_url: url, reflection, status: 'pending' })
        .eq('id', existingSubmission.id)
      if (error) { setError(error.message); setLoading(false); return }
    } else {
      // Insert new submission
      const { error } = await supabase.from('submissions').insert({
        student_id: studentId,
        module_id: moduleId,
        submission_url: url,
        reflection,
        xp_earned: xpReward,
        status: 'pending',
      })
      if (error) { setError(error.message); setLoading(false); return }
    }

    setSuccess(true)
    setLoading(false)
    router.refresh()
  }

  if (success) {
    return (
      <div className="bg-fg-teal/10 border border-fg-teal/30 rounded-2xl p-6 text-center">
        <p className="text-2xl mb-2">🎯</p>
        <p className="font-display font-bold text-lg text-fg-dark">Submitted!</p>
        <p className="text-sm text-fg-mid mt-1">
          Your work is under review. You&apos;ll earn {xpReward} XP once approved.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isRevision && (
        <div className="bg-fg-red/10 border border-fg-red/30 rounded-xl px-4 py-3 text-sm text-fg-red font-medium">
          Your teacher requested revisions. Update your work and resubmit.
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-fg-dark mb-1.5">
          Project / Work Link
        </label>
        <input
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://docs.google.com/... or your project URL"
          className="w-full rounded-xl border border-fg-lavender px-4 py-3 text-sm text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:ring-2 focus:ring-fg-primary/40"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-fg-dark mb-1.5">
          Reflection
        </label>
        <textarea
          required
          rows={5}
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="What did you build? What did you learn? What would you do differently?"
          className="w-full rounded-xl border border-fg-lavender px-4 py-3 text-sm text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:ring-2 focus:ring-fg-primary/40 resize-none"
        />
      </div>

      {error && (
        <p className="text-fg-red text-sm bg-fg-red/10 rounded-xl px-4 py-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-fg-primary text-white font-semibold rounded-xl py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? 'Submitting...' : isRevision ? 'Resubmit Work' : `Submit for ${xpReward} XP`}
      </button>
    </form>
  )
}
