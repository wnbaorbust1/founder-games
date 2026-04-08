'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { createDistrict } from '@/lib/actions'
import { Copy, Check } from 'lucide-react'

type District = { id: string; name: string; class_code: string }

export default function TeacherSetupPage() {
  const supabase = createClient()
  const [district, setDistrict] = useState<District | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const [name, setName] = useState('')
  const [classCode, setClassCode] = useState('')

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase
        .from('districts')
        .select('id, name, class_code')
        .eq('teacher_id', user.id)
        .maybeSingle()
      setDistrict(data)
      if (data) {
        setName(data.name)
        setClassCode(data.class_code)
      }
      setLoading(false)
    }
    load()
  }, [supabase])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await createDistrict(name, classCode)
      setDistrict({ id: '', name, class_code: classCode.toUpperCase() })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    }
    setSaving(false)
  }

  function copyCode() {
    navigator.clipboard.writeText(district?.class_code ?? classCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return <div className="text-fg-mid text-sm">Loading...</div>
  }

  return (
    <div className="max-w-lg space-y-8">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-fg-dark">Class Setup</h1>
        <p className="mt-1 text-sm text-fg-mid">
          {district ? 'Your class is live.' : 'Create your class to get started.'}
        </p>
      </div>

      {/* Existing class code display */}
      {district && (
        <div className="bg-fg-primary/5 border border-fg-primary/20 rounded-2xl p-6">
          <p className="text-xs font-semibold text-fg-mid uppercase tracking-wide mb-1">
            Your Class Code
          </p>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-mono font-extrabold text-3xl text-fg-primary tracking-widest">
              {district.class_code}
            </span>
            <button
              onClick={copyCode}
              className="flex items-center gap-1.5 text-xs font-semibold text-fg-mid hover:text-fg-primary transition-colors bg-white border border-fg-lavender px-3 py-1.5 rounded-lg"
            >
              {copied ? <Check size={13} className="text-fg-teal" /> : <Copy size={13} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <p className="text-xs text-fg-mid mt-3">
            Share this code with students so they can join <strong>{district.name}</strong>.
          </p>
        </div>
      )}

      {/* Create form */}
      {!district && (
        <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-fg-lavender p-6 space-y-5">
          <h2 className="font-display font-bold text-lg text-fg-dark">Create Your Class</h2>

          <div>
            <label className="block text-sm font-semibold text-fg-dark mb-1.5">
              Class / School Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Lincoln High — Period 3"
              className="w-full rounded-xl border border-fg-lavender px-4 py-3 text-sm text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:ring-2 focus:ring-fg-primary/40"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-fg-dark mb-1.5">
              Class Code
            </label>
            <input
              type="text"
              required
              value={classCode}
              onChange={(e) => setClassCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
              placeholder="e.g. FG2025A"
              maxLength={10}
              className="w-full rounded-xl border border-fg-lavender px-4 py-3 text-sm text-fg-dark font-mono uppercase placeholder:text-fg-mid/50 focus:outline-none focus:ring-2 focus:ring-fg-primary/40"
            />
            <p className="text-xs text-fg-mid mt-1">
              Letters and numbers only. Students use this to join your class.
            </p>
          </div>

          {error && (
            <p className="text-fg-red text-sm bg-fg-red/10 rounded-xl px-4 py-3">{error}</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-fg-primary text-white font-semibold rounded-xl py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {saving ? 'Creating...' : 'Create Class'}
          </button>
        </form>
      )}

      {/* Teacher signup instructions */}
      <div className="bg-white rounded-2xl border border-fg-lavender p-6">
        <h2 className="font-display font-bold text-base text-fg-dark mb-3">How It Works</h2>
        <ol className="space-y-2 text-sm text-fg-mid list-decimal list-inside">
          <li>Share your class code with students.</li>
          <li>Students sign up at <strong>/login</strong> and enter your class code.</li>
          <li>They work through 30 missions across 4 Arenas.</li>
          <li>You review and approve submissions here to award XP and badges.</li>
          <li>Track class progress on the leaderboard.</li>
        </ol>
      </div>
    </div>
  )
}
