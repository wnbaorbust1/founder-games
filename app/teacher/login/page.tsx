'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { GraduationCap, Eye, EyeOff } from 'lucide-react'

export default function TeacherLoginPage() {
  const router = useRouter()
  const supabase = createClient()

  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [classCode, setClassCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Teachers use a deterministic password derived from classCode + email
  function derivePassword(code: string, mail: string) {
    return `FG${btoa(`${code.toUpperCase()}-${mail.toLowerCase()}`).replace(/[^a-zA-Z0-9]/g, '').slice(0, 20)}T!`
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const code = classCode.trim().toUpperCase()
    const mail = email.trim().toLowerCase()

    try {
      const password = derivePassword(code, mail)

      // 1. Try signing in first (returning teacher)
      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: mail,
        password,
      })

      if (signInErr) {
        // 2. First time — sign up
        const { data: signUp, error: signUpErr } = await supabase.auth.signUp({
          email: mail,
          password,
          options: { data: { name: name.trim(), role: 'teacher' } },
        })

        if (signUpErr) {
          setError(signUpErr.message)
          setLoading(false)
          return
        }

        if (signUp.user) {
          const teacherId = signUp.user.id

          // 3. Upsert teacher record
          await supabase.from('teachers').upsert({
            id: teacherId,
            name: name.trim(),
            email: mail,
            class_code: code,
          }, { onConflict: 'email' })

          // 4. Create district if code doesn't exist yet
          const { data: existing } = await supabase
            .from('districts')
            .select('id')
            .eq('class_code', code)
            .maybeSingle()

          if (!existing) {
            await supabase.from('districts').insert({
              name: `${name.trim()}'s Class`,
              class_code: code,
              teacher_id: teacherId,
            })
          }
        }
      }

      router.push('/teacher')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
    }

    setLoading(false)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: '#F8F5FF' }}
    >
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: '#6C3FF5' }}
          >
            <GraduationCap size={28} color="#fff" />
          </div>
          <h1
            className="font-display font-bold"
            style={{ fontSize: 26, color: '#1A1A2E' }}
          >
            Teacher Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: '#4A4A6A' }}>
            The Founder Games — Educator Access
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-8 space-y-5"
          style={{
            background: '#fff',
            border: '1px solid #E8E4F0',
            boxShadow: '0 4px 24px rgba(108,63,245,0.08)',
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* School Email */}
            <div>
              <label
                className="block text-sm font-semibold mb-1.5"
                style={{ color: '#1A1A2E' }}
              >
                School Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@school.edu"
                className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-shadow"
                style={{
                  borderColor: '#E8E4F0',
                  color: '#1A1A2E',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#6C3FF5')}
                onBlur={(e) => (e.currentTarget.style.borderColor = '#E8E4F0')}
              />
            </div>

            {/* Teacher Name */}
            <div>
              <label
                className="block text-sm font-semibold mb-1.5"
                style={{ color: '#1A1A2E' }}
              >
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ms. Johnson"
                className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-shadow"
                style={{ borderColor: '#E8E4F0', color: '#1A1A2E' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#6C3FF5')}
                onBlur={(e) => (e.currentTarget.style.borderColor = '#E8E4F0')}
              />
            </div>

            {/* Class Code */}
            <div>
              <label
                className="block text-sm font-semibold mb-1.5"
                style={{ color: '#1A1A2E' }}
              >
                Class Code
              </label>
              <input
                type="text"
                required
                value={classCode}
                onChange={(e) => setClassCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                placeholder="FG2025A"
                maxLength={10}
                className="w-full rounded-xl border px-4 py-3 text-sm font-mono uppercase focus:outline-none focus:ring-2 transition-shadow"
                style={{ borderColor: '#E8E4F0', color: '#1A1A2E' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#6C3FF5')}
                onBlur={(e) => (e.currentTarget.style.borderColor = '#E8E4F0')}
              />
              <p className="text-xs mt-1" style={{ color: '#4A4A6A' }}>
                Choose a code for your class (e.g. SMITH2025). Students will use this to join.
              </p>
            </div>

            {error && (
              <div
                className="text-sm px-4 py-3 rounded-xl"
                style={{ background: 'rgba(255,77,109,0.08)', color: '#FF4D6D' }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full font-semibold py-3 rounded-xl text-sm transition-opacity disabled:opacity-50"
              style={{ background: '#6C3FF5', color: '#fff' }}
            >
              {loading ? 'Signing in...' : 'Enter Dashboard →'}
            </button>
          </form>

          <p className="text-center text-xs" style={{ color: '#4A4A6A' }}>
            Students sign in at{' '}
            <a href="/login" className="underline" style={{ color: '#6C3FF5' }}>
              /login
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
