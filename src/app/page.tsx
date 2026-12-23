import { PrimaryAction } from '@/components/ui/controls'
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

// Without this, `next build` freezes the list at build time.
export const dynamic = 'force-dynamic'

export default function HomePage() {
  const applications = listApplications(getDataDir())

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">Applications</h1>
        <PrimaryAction href="/applications/new">New application</PrimaryAction>
      </div>

      {applications.length === 0 ? (
        <div className="py-16 text-center text-[var(--muted)]">
          <p className="mb-3 text-base">No applications yet.</p>
          <Link href="/applications/new" className="text-sm text-green-700 hover:underline">
            Add your first one →
          </Link>
        </div>
      ) : (
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-stone-200">
              <th className="pr-6 pb-3 text-left font-medium text-stone-500">Company</th>
              <th className="pr-6 pb-3 text-left font-medium text-stone-500">Status</th>
              <th className="pr-6 pb-3 text-left font-medium text-stone-500">Applied</th>
              <th className="pb-3 text-left font-medium text-stone-500">Posting</th>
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
                  <span className="text-xs font-semibold tracking-wide text-stone-600 uppercase">
                    {STATUS_LABEL[app.status] ?? app.status}
                  </span>
                </td>
                <td className="py-3 pr-6 text-stone-500 tabular-nums">{app.applied_date ?? '—'}</td>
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
                    <span className="text-[var(--muted)]">—</span>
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
