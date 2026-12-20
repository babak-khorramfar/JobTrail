import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getApplication } from '@/lib/applications'
import { getDataDir } from '@/lib/data-dir'

const STATUSES = ['applied', 'screening', 'interview', 'offer', 'rejected', 'ghosted'] as const

function fmt(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const app = getApplication(getDataDir(), parseInt(id, 10))
  if (!app) notFound()

  return (
    <div className="max-w-2xl">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">{app.company.name}</h1>
          {app.posting_url && (
            <a
              href={app.posting_url}
              className="mt-0.5 text-sm text-green-700 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              View posting
            </a>
          )}
        </div>
        <Link href="/" className="text-sm text-stone-400 hover:text-stone-600">
          ← Back
        </Link>
      </div>

      {/* Key details */}
      <dl className="mb-8 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
        <dt className="font-medium text-stone-500">Status</dt>
        <dd className="text-xs font-semibold uppercase tracking-wide">{app.status}</dd>

        <dt className="font-medium text-stone-500">Applied</dt>
        <dd className="tabular-nums">{app.applied_date ?? '—'}</dd>

        {app.salary_range && (
          <>
            <dt className="font-medium text-stone-500">Salary</dt>
            <dd>{app.salary_range}</dd>
          </>
        )}
        {app.work_location && (
          <>
            <dt className="font-medium text-stone-500">Location</dt>
            <dd>{app.work_location}</dd>
          </>
        )}
      </dl>

      {/* Change status */}
      <section className="mb-8">
        <h2 className="mb-3 font-semibold text-stone-900">Change status</h2>
        <form
          method="POST"
          action={`/api/applications/${app.id}/status`}
          className="flex items-center gap-3"
        >
          <select
            name="status"
            defaultValue={app.status}
            className="rounded border border-stone-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-700"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
          >
            Update
          </button>
        </form>

        {app.status_history.length > 0 && (
          <ol className="mt-3 space-y-1">
            {app.status_history.map((h, i) => (
              <li key={i} className="text-xs text-stone-400">
                <span className="font-medium text-stone-500">{h.status}</span> — {h.changed_at}
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* Job description */}
      {app.job_description && (
        <section className="mb-8">
          <h2 className="mb-2 font-semibold text-stone-900">Job description</h2>
          <div className="whitespace-pre-wrap rounded border border-stone-200 bg-stone-50 p-4 text-sm leading-relaxed text-stone-700">
            {app.job_description}
          </div>
        </section>
      )}

      {/* Notes */}
      {app.notes && (
        <section className="mb-8">
          <h2 className="mb-2 font-semibold text-stone-900">Notes</h2>
          <div className="whitespace-pre-wrap rounded border border-stone-200 bg-stone-50 p-4 text-sm leading-relaxed text-stone-700">
            {app.notes}
          </div>
        </section>
      )}

      {/* Documents */}
      <section className="mb-8">
        <h2 className="mb-3 font-semibold text-stone-900">Documents</h2>
        {app.documents.length === 0 ? (
          <p className="text-sm text-stone-400">No documents attached.</p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {app.documents.map((doc) => (
              <li key={doc.id} className="flex items-center gap-4 py-2.5">
                <a
                  href={`/api/documents/${doc.id}`}
                  className="text-sm font-medium text-green-700 hover:underline"
                  download
                >
                  {doc.original_name}
                </a>
                <span className="text-xs text-stone-400">
                  {doc.mime_type} · {fmt(doc.size)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
