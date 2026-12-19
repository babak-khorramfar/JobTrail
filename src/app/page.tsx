import Link from 'next/link'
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

export default function HomePage() {
  const applications = listApplications(getDataDir())

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Applications</h1>
        <Link
          href="/applications/new"
          className="bg-green-700 hover:bg-green-800 text-white text-sm font-medium px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
        >
          New application
        </Link>
      </div>

      {applications.length === 0 ? (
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
