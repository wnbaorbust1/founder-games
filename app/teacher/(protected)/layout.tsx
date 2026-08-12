import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LayoutDashboard, ClipboardList, Users, Settings, LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'

const NAV = [
  { href: '/teacher',             label: 'Overview',    icon: LayoutDashboard },
  { href: '/teacher/submissions', label: 'Submissions', icon: ClipboardList   },
  { href: '/teacher/students',    label: 'Students',    icon: Users           },
  { href: '/teacher/setup',       label: 'Setup',       icon: Settings        },
]

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/teacher/login')

  const { data: teacher } = await supabase
    .from('teachers')
    .select('name, email')
    .eq('id', user.id)
    .maybeSingle()

  if (!teacher) redirect('/teacher/login')

  const { data: district } = await supabase
    .from('districts')
    .select('name, class_code')
    .eq('teacher_id', user.id)
    .maybeSingle()

  const { count: pendingCount } = await supabase
    .from('submissions')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'pending')
    .in(
      'student_id',
      district
        ? (await supabase
            .from('students')
            .select('id')
            .eq('class_code', district.class_code)
          ).data?.map((s) => s.id) ?? []
        : []
    )

  const teacherInitials = teacher.name
    .split(' ')
    .map((w: string) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#F8F5FF' }}>
      {/* Top nav */}
      <header
        className="h-14 flex items-center justify-between px-6 sticky top-0 z-40"
        style={{
          background: '#fff',
          borderBottom: '1px solid #E8E4F0',
          boxShadow: '0 1px 0 #E8E4F0',
        }}
      >
        <Link href="/teacher" className="font-display font-bold text-base" style={{ color: '#1A1A2E' }}>
          THE FOUNDER GAMES{' '}
          <span style={{ color: '#6C3FF5' }}>— Teacher Dashboard</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-semibold" style={{ color: '#1A1A2E' }}>
              {teacher.name}
            </span>
            <span className="text-xs" style={{ color: '#4A4A6A' }}>
              {teacher.email}
            </span>
          </div>

          <div
            className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm"
            style={{ background: '#6C3FF5', color: '#fff' }}
          >
            {teacherInitials}
          </div>

          <form>
            <button
              formAction={async () => {
                'use server'
                const supabase = await createClient()
                await supabase.auth.signOut()
                redirect('/teacher/login')
              }}
              className="flex items-center gap-1.5 text-sm font-medium transition-colors"
              style={{ color: '#4A4A6A' }}
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </form>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className="hidden md:flex flex-col w-52 shrink-0 p-4 gap-1"
          style={{ background: '#fff', borderRight: '1px solid #E8E4F0' }}
        >
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
              style={{ color: '#4A4A6A' }}
            >
              <span className="flex items-center gap-2.5">
                <Icon size={16} />
                {label}
              </span>
              {label === 'Submissions' && (pendingCount ?? 0) > 0 && (
                <span
                  className="text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: '#FF4D6D' }}
                >
                  {pendingCount}
                </span>
              )}
            </Link>
          ))}
        </aside>

        <main className="flex-1 px-6 py-8 max-w-6xl">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 flex"
        style={{ background: '#fff', borderTop: '1px solid #E8E4F0' }}
      >
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center gap-1 py-3 text-[11px] font-medium relative transition-colors"
            style={{ color: '#4A4A6A' }}
          >
            <Icon size={18} />
            {label}
            {label === 'Submissions' && (pendingCount ?? 0) > 0 && (
              <span
                className="absolute top-2 right-1/4 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                style={{ background: '#FF4D6D' }}
              >
                {pendingCount}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </div>
  )
}
