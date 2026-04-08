import Link from 'next/link'

const QUICK_LINKS = [
  { href: '/districts',    label: 'For Districts'   },
  { href: '/the-game',     label: 'The Game'         },
  { href: '/pricing',      label: 'Pricing'          },
  { href: '/teks',         label: 'TEKS Alignment'   },
  { href: '/contact',      label: 'Contact'          },
]

export default function Footer() {
  return (
    <footer style={{ background: '#1A1A2E' }}>
      <div className="max-w-6xl mx-auto px-6 py-[60px]">

        {/* Three-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <p
              className="font-display font-bold text-[18px] text-fg-primary"
            >
              THE FOUNDER GAMES
            </p>
            <p
              className="text-[14px] leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)' }}
            >
              Enter the arena. Build your empire. Launch for real.
            </p>
            <p
              className="text-[13px]"
              style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)' }}
            >
              A{' '}
              <a
                href="https://danielslegacygroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-white transition-colors"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                Daniels Legacy Group
              </a>{' '}
              Product
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="space-y-4">
            <p
              className="font-display font-medium text-[14px] text-white"
            >
              Explore
            </p>
            <nav className="flex flex-col gap-2.5">
              {QUICK_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-[14px] transition-colors duration-200 hover:text-white w-fit"
                  style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)' }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3 — About */}
          <div className="space-y-4">
            <p
              className="font-display font-medium text-[14px] text-white"
            >
              Built by
            </p>
            <div className="space-y-1.5">
              <p
                className="text-[14px] font-medium text-white"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Samantha Daniels
              </p>
              {[
                'CPD Certified AI Consultant',
                'Pflugerville ISD Educator',
                'SDVOSB Certified',
              ].map((line) => (
                <p
                  key={line}
                  className="text-[13px]"
                  style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)' }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px]"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.3)',
            fontFamily: 'var(--font-body)',
          }}
        >
          <p>© {new Date().getFullYear()} Daniels Legacy Group. All rights reserved.</p>
          <Link
            href="/privacy"
            className="hover:text-white transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
