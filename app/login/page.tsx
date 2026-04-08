'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

// ─────────────────────────────────────────────
// Deterministic password — class code is the key.
// Students never see or enter a password.
// ─────────────────────────────────────────────
function makePassword(classCode: string, email: string): string {
  const raw = `FG-${classCode.toUpperCase()}-${email.toLowerCase()}-2025`
  return `Fg${btoa(raw).replace(/[^a-zA-Z0-9]/g, '').slice(0, 20)}1!`
}

// ─────────────────────────────────────────────
// Student login/signup (class code + name + email)
// ─────────────────────────────────────────────
function StudentForm() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [classCode, setClassCode] = useState('')
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')

  const inputCls =
    'w-full rounded-[10px] border border-[#E0D8FF] px-4 py-3 text-[15px] text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:border-fg-primary transition-colors'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const code = classCode.trim().toUpperCase()
    const emailLower = email.trim().toLowerCase()
    const password = makePassword(code, emailLower)

    // 1. Verify class code exists in districts table
    const { data: district, error: distErr } = await supabase
      .from('districts')
      .select('id, class_code')
      .eq('class_code', code)
      .maybeSingle()

    if (distErr || !district) {
      setError('Class code not found. Ask your teacher to double-check it.')
      setLoading(false)
      return
    }

    // 2. Try signing in (returning student)
    const { data: signInData, error: signInErr } = await supabase.auth.signInWithPassword({
      email: emailLower,
      password,
    })

    if (!signInErr && signInData.user) {
      // Returning student — check onboarding
      const { data: student } = await supabase
        .from('students')
        .select('founder_type')
        .eq('id', signInData.user.id)
        .maybeSingle()

      router.push(student?.founder_type ? '/dashboard' : '/onboarding')
      router.refresh()
      return
    }

    // 3. New student — sign up
    const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
      email: emailLower,
      password,
    })

    if (signUpErr) {
      setError(signUpErr.message)
      setLoading(false)
      return
    }

    if (signUpData.user) {
      const { error: insertErr } = await supabase.from('students').insert({
        id: signUpData.user.id,
        name: firstName.trim(),
        email: emailLower,
        class_code: code,
        founder_type: '',
        founder_motto: '',
        total_xp: 0,
        current_arena: 1,
        district_id: district.id,
      })

      if (insertErr) {
        setError(insertErr.message)
        setLoading(false)
        return
      }

      router.push('/onboarding')
      router.refresh()
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-[13px] font-medium text-fg-mid mb-1.5">
          Class Code
        </label>
        <input
          type="text"
          required
          value={classCode}
          onChange={(e) => { setClassCode(e.target.value.toUpperCase()); setError('') }}
          placeholder="Enter your class code (e.g. FG2025A)"
          className={`${inputCls} font-mono uppercase`}
          autoComplete="off"
        />
      </div>

      <div>
        <label className="block text-[13px] font-medium text-fg-mid mb-1.5">
          Your First Name
        </label>
        <input
          type="text"
          required
          value={firstName}
          onChange={(e) => { setFirstName(e.target.value); setError('') }}
          placeholder="Jordan"
          className={inputCls}
        />
      </div>

      <div>
        <label className="block text-[13px] font-medium text-fg-mid mb-1.5">
          School Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => { setEmail(e.target.value); setError('') }}
          placeholder="you@student.district.edu"
          className={inputCls}
        />
      </div>

      {error && (
        <p className="text-fg-red text-sm bg-fg-red/10 rounded-xl px-4 py-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-fg-primary text-white font-medium text-[16px] rounded-[10px] py-[14px] hover:opacity-90 transition-opacity disabled:opacity-60 mt-2"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            <span>Entering…</span>
          </>
        ) : (
          'Enter the Arena'
        )}
      </button>
    </form>
  )
}

// ─────────────────────────────────────────────
// Teacher login (email + password)
// ─────────────────────────────────────────────
function TeacherForm() {
  const router = useRouter()
  const supabase = createClient()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const inputCls =
    'w-full rounded-[10px] border border-[#E0D8FF] px-4 py-3 text-[15px] text-fg-dark placeholder:text-fg-mid/50 focus:outline-none focus:border-fg-primary transition-colors'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) { setError(error.message); setLoading(false); return }
      router.push('/teacher')
      router.refresh()
      return
    }

    const { data, error: signUpErr } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    })
    if (signUpErr) { setError(signUpErr.message); setLoading(false); return }

    if (data.user) {
      const { error: insertErr } = await supabase.from('teachers').insert({
        id: data.user.id,
        name: name.trim(),
        email: email.toLowerCase(),
      })
      if (insertErr) { setError(insertErr.message); setLoading(false); return }
      router.push('/teacher/setup')
      router.refresh()
    }
    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex rounded-xl overflow-hidden border border-fg-lavender">
        {(['login', 'signup'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); setError('') }}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              mode === m ? 'bg-fg-primary text-white' : 'bg-white text-fg-mid hover:bg-fg-lavender'
            }`}
          >
            {m === 'login' ? 'Log In' : 'Create Account'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputCls}
          />
        )}
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="teacher@district.edu"
          className={inputCls}
        />
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className={inputCls}
        />
        {error && (
          <p className="text-fg-red text-sm bg-fg-red/10 rounded-xl px-4 py-3">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-fg-primary text-white font-medium text-[16px] rounded-[10px] py-[14px] hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : null}
          {mode === 'login' ? 'Sign In' : 'Create Teacher Account'}
        </button>
      </form>
    </div>
  )
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function LoginPage() {
  const [tab, setTab] = useState<'student' | 'teacher'>('student')

  return (
    <div className="min-h-screen flex items-center justify-center bg-fg-bg px-4 py-12">
      <div
        className="w-full max-w-[420px] bg-white p-10"
        style={{
          borderRadius: '20px',
          border: '1px solid rgba(108,63,245,0.15)',
        }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <p className="font-display font-bold text-[22px] text-fg-primary tracking-tight">
            THE FOUNDER GAMES
          </p>
          <p className="text-[14px] text-fg-mid mt-1">Enter the arena.</p>
        </div>

        {/* Tab switcher */}
        <div
          className="flex rounded-xl overflow-hidden mb-7"
          style={{ border: '1px solid rgba(108,63,245,0.15)' }}
        >
          {([
            { value: 'student', label: 'Student' },
            { value: 'teacher', label: 'Teacher' },
          ] as const).map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={`flex-1 py-2.5 text-[14px] font-medium transition-colors ${
                tab === value
                  ? 'bg-fg-primary text-white'
                  : 'text-fg-mid hover:bg-fg-lavender'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'student' ? <StudentForm /> : <TeacherForm />}

        <p className="text-center text-[12px] text-fg-mid mt-6">
          By entering you agree to compete with honor.
        </p>
      </div>
    </div>
  )
}
