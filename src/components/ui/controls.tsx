import Link from 'next/link'
import type { ReactElement } from 'react'

export function PrimaryAction({ href, children }: { href?: string; children: string }) {
  return href !== undefined ? (
    <Link className="primary-action" href={href}>
      {children}
    </Link>
  ) : (
    <button className="primary-action" type="submit">
      {children}
    </button>
  )
}

export function Field({ label, children }: { label: string; children: ReactElement }) {
  return (
    <label className="field">
      {label}
      {children}
    </label>
  )
}
