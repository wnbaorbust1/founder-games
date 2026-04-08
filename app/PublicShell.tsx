'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const APP_ROUTES = ['/dashboard', '/teacher']

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAppRoute = APP_ROUTES.some((r) => pathname.startsWith(r))

  if (isAppRoute) return <>{children}</>

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}
