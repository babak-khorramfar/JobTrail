import Link from 'next/link'
import { searchCompanies } from '@/lib/companies'
import { getDb } from '@/lib/db'
import { listApplications } from '@/lib/applications'
import { getDataDir } from '@/lib/data-dir'

const STATUS_LABEL: Record<string, string> = {
  applied: 'Applied',
  screening: 'Screening',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  ghosted: 'Ghosted',
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? ''
  const dataDir = getDataDir()
  const companies = searchCompanies(getDb(dataDir), query)
  const applications = query ? [] : listApplications(dataDir)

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

      <form action="/" method="get" role="search" className="mb-4">
        <label htmlFor="company-search" className="block mb-2 font-medium">Search companies</label>
        <div className="flex gap-2">
          <input id="company-search" type="search" name="q" defaultValue={query} autoFocus
            className="min-w-0 flex-1 rounded border border-stone-400 px-3 py-2 focus:ring-2 focus:ring-green-700" />
          <button type="submit" className="rounded bg-green-700 px-4 py-2 text-white hover:bg-green-800">
            Search
          </button>
        </div>
      </form>
      {query && <a className="text-sm text-green-800 underline" href="/">Clear search</a>}
      {companies.length ? (
        <ul className="my-4 max-h-64 overflow-auto divide-y divide-stone-200">
          {companies.map(company => (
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
          <p>No company matches</p>
          <Link href={{ pathname: '/applications/new', query: { company: query } }}
            className="text-green-800 underline">
            New application for {query}
          </Link>
        </div>
      )}

      {!query && <h2 className="mt-8 mb-4 text-xl font-bold">Applications</h2>}
      {query ? null : applications.length === 0 ? (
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
            {applications.map((app) => (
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
