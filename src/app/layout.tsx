import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'JobTrail',
  description: 'Track your job applications — stored only on this computer.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-stone-50 font-sans text-stone-800 antialiased">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight text-green-800">
            JobTrail
          </Link>
          <Link href="/applications/new" className="primary-action home-header-action hidden">
            <span aria-hidden="true">+</span> New application
          </Link>
        </header>
        <main className="mx-auto max-w-4xl px-6 py-8">{children}</main>
        <footer className="mt-16 border-t border-stone-100 py-5 text-center text-xs text-[var(--muted)]">
          Saved on this computer · no account · no network
        </footer>
      </body>
    </html>
  )
}
