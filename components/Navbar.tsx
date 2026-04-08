'use client'

import { useState } from 'react'
import Link from 'next/link'
import { X, Menu } from 'lucide-react'

const NAV_LINKS = [
  { href: '/districts', label: 'For Districts' },
  { href: '/the-game',  label: 'The Game'      },
  { href: '/pricing',   label: 'Pricing'        },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 h-16 bg-white flex items-center px-6"
        style={{ borderBottom: '1px solid rgba(108,63,245,0.12)' }}
      >
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            className="font-display font-bold text-[18px] text-fg-primary tracking-tight"
          >
            THE FOUNDER GAMES
          </Link>

          {/* Center nav — desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-[15px] text-fg-mid hover:text-fg-primary transition-colors duration-200"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right side — desktop */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-[14px] text-fg-mid hover:text-fg-primary transition-colors duration-200"
            >
              Student Login
            </Link>
            <Link
              href="/districts"
              className="text-[14px] font-medium text-white px-5 py-2 rounded-lg transition-colors duration-200"
              style={{ background: '#6C3FF5' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#5A30D0')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#6C3FF5')}
            >
              Request Proposal
            </Link>
          </div>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-fg-mid hover:text-fg-primary transition-colors p-1"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-white">
          <div
            className="flex items-center justify-between px-6 h-16 shrink-0"
            style={{ borderBottom: '1px solid rgba(108,63,245,0.12)' }}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-display font-bold text-[18px] text-fg-primary"
            >
              THE FOUNDER GAMES
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="text-fg-mid hover:text-fg-primary transition-colors p-1"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-col px-6 py-6 gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-[16px] text-fg-mid hover:text-fg-primary transition-colors py-3 border-b border-fg-lavender"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="text-[16px] text-fg-mid hover:text-fg-primary transition-colors py-3 border-b border-fg-lavender"
            >
              Student Login
            </Link>
          </nav>

          <div className="px-6 mt-2">
            <Link
              href="/districts"
              onClick={() => setOpen(false)}
              className="block w-full text-center text-[14px] font-medium text-white py-3 rounded-lg"
              style={{ background: '#6C3FF5' }}
            >
              Request Proposal
            </Link>
          </div>
        </div>
      )}

      {/* Spacer so content starts below fixed navbar */}
      <div className="h-16" />
    </>
  )
}
