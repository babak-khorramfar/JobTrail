'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { companySearchKey } from '@/lib/company-search-key'
import type { ApplicationSummary } from '@/lib/applications'
import type { Company } from '@/lib/companies'

const STATUS_LABEL: Record<string, string> = {
  applied: 'Applied',
  screening: 'Screening',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  ghosted: 'Ghosted',
}

export default function CompanySearch({ initialQuery, companies, applications }: {
  initialQuery: string
  companies: Pick<Company, 'id' | 'name'>[]
  applications: ApplicationSummary[]
}) {
  const [text, setText] = useState(initialQuery)
  const input = useRef<HTMLInputElement>(null)
  const query = text.trim()
  const key = companySearchKey(query)
  const matches = (name: string) => companySearchKey(name).includes(key)
  const results = companies.filter(company => matches(company.name))
  const history = applications.filter(app => matches(app.company_name))

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Companies</h1>
        <Link
          href="/applications/new"
          className="bg-green-700 hover:bg-green-800 text-white text-sm font-medium px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
        >
          New application
        </Link>
      </div>

      <form action="/" method="get" role="search" className="mb-4" onSubmit={event => event.preventDefault()}>
        <label htmlFor="company-search" className="block mb-2 font-medium">Search companies</label>
        <div className="flex gap-2">
          <input id="company-search" type="search" name="q" ref={input} value={text} onChange={event => setText(event.target.value)} autoFocus
            className="min-w-0 flex-1 rounded border border-stone-400 px-3 py-2 focus:ring-2 focus:ring-green-700" />
          <button type="button" disabled={!text}
            onClick={() => { setText(''); input.current?.focus() }}
            className="rounded border px-4 py-2 disabled:opacity-50">
            Clear
          </button>
        </div>
      </form>
      <p role="status" className="text-sm text-stone-600">
        {results.length === 0 ? 'No company matches' :
          results.length === 1 ? '1 company' : results.length + ' companies'}
      </p>
      {results.length ? (
        <ul className="my-4 max-h-64 overflow-auto divide-y divide-stone-200">
          {results.map(company => (
            <li key={company.id}>
              <Link href={`/companies/${company.id}`} prefetch={false}
                className="block py-2 px-1 text-green-800 hover:underline focus-visible:ring-inset focus-visible:ring-2">
                {company.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : query && (
        <div className="my-6">
          <Link href={{ pathname: '/applications/new', query: { company: query } }}
            className="text-green-800 underline">
            New application for {query}
          </Link>
        </div>
      )}

      {history.length > 0 && <h2 className="mt-8 mb-4 text-xl font-bold">Applications</h2>}
      {query && !history.length ? null : history.length === 0 ? (
        <div className="text-center py-16 text-stone-400">
          <p className="mb-3 text-base">No applications yet.</p>
          <Link href="/applications/new" className="text-green-700 hover:underline text-sm">
            Add your first one →
          </Link>
        </div>
      ) : (
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-stone-200">
              <th className="text-left pb-3 font-medium text-stone-500 pr-6">Company</th>
              <th className="text-left pb-3 font-medium text-stone-500 pr-6">Status</th>
              <th className="text-left pb-3 font-medium text-stone-500 pr-6">Applied</th>
              <th className="text-left pb-3 font-medium text-stone-500">Posting</th>
            </tr>
          </thead>
          <tbody>
            {history.map((app) => (
              <tr key={app.id} className="border-b border-stone-100 hover:bg-white/60">
                <td className="py-3 pr-6">
                  <Link
                    href={`/applications/${app.id}`}
                    className="font-medium text-green-800 hover:underline"
                  >
                    {app.company_name}
                  </Link>
                </td>
                <td className="py-3 pr-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-stone-600">
                    {STATUS_LABEL[app.status] ?? app.status}
                  </span>
                </td>
                <td className="py-3 pr-6 text-stone-500 tabular-nums">
                  {app.applied_date ?? '—'}
                </td>
                <td className="py-3">
                  {app.posting_url ? (
                    <a
                      href={app.posting_url}
                      className="text-green-700 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View
                    </a>
                  ) : (
                    <span className="text-stone-300">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
