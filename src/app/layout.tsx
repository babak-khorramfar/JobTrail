import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JobTrail',
  description: 'Track your job applications — stored only on this computer.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-stone-800 font-sans antialiased">
        <header className="border-b border-stone-200 bg-white px-6 py-4 flex items-center justify-between">
          <a href="/" className="text-green-800 font-semibold text-lg tracking-tight">
            JobTrail
          </a>
        </header>
        <main className="max-w-4xl mx-auto px-6 py-8">{children}</main>
        <footer className="border-t border-stone-100 mt-16 py-5 text-center text-xs text-stone-400">
          Saved on this computer · no account · no network
        </footer>
      </body>
    </html>
  )
}
