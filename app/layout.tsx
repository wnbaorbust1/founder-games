import type { Metadata } from 'next'
import { DM_Sans, Syne } from 'next/font/google'
import './globals.css'
import PublicShell from './PublicShell'

const dmSans = DM_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const syne = Syne({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '700', '800'],
})

export const metadata: Metadata = {
  title: 'The Founder Games',
  description:
    'A gamified high school entrepreneurship and AI curriculum. Every student builds, pitches, and launches a real product.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`}>
      <body className={dmSans.className}>
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  )
}
