const STATUSES = ['applied', 'screening', 'interview', 'offer', 'rejected', 'ghosted'] as const

const inputCls =
  'w-full border border-stone-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent'

export default async function NewApplicationPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; company?: string | string[] }>
}) {
  const { error, company } = await searchParams

  return (
    <div className="max-w-2xl">
      <div className="mb-6 flex items-center gap-3">
        <a href="/" className="text-sm text-stone-400 hover:text-stone-600">
          ← Back
        </a>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">New application</h1>
      </div>

      {error && (
        <div className="mb-5 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {error}
        </div>
      )}

      <form
        method="POST"
        action="/api/applications"
        encType="multipart/form-data"
        className="space-y-5"
      >
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="company_name">
            Company <span className="text-red-500">*</span>
          </label>
          <input id="company_name" name="company_name" required className={inputCls}
            defaultValue={typeof company === 'string' ? company : ''} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="posting_url">
            Posting URL
          </label>
          <input id="posting_url" name="posting_url" type="url" className={inputCls} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="applied_date">
              Applied date
            </label>
            <input id="applied_date" name="applied_date" type="date" className={inputCls} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="status">
              Status
            </label>
            <select id="status" name="status" className={inputCls}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="salary_range">
              Salary range
            </label>
            <input
              id="salary_range"
              name="salary_range"
              className={inputCls}
              placeholder="e.g. €60k–€80k"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="work_location">
              Work location
            </label>
            <input
              id="work_location"
              name="work_location"
              className={inputCls}
              placeholder="e.g. Remote, Berlin"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="job_description">
            Job description
          </label>
          <textarea id="job_description" name="job_description" rows={5} className={inputCls} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="notes">
            Notes
          </label>
          <textarea id="notes" name="notes" rows={4} className={inputCls} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="documents">
            Documents
          </label>
          <input
            id="documents"
            name="documents"
            type="file"
            multiple
            className="w-full text-sm text-stone-600 file:mr-3 file:rounded file:border-0 file:bg-stone-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-stone-700 hover:file:bg-stone-200"
          />
          <p className="mt-1 text-xs text-stone-400">
            PDF, DOC, DOCX, TXT and other file types accepted.
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="rounded bg-green-700 px-6 py-2 text-sm font-medium text-white hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2"
          >
            Save application
          </button>
          <a
            href="/"
            className="rounded border border-stone-300 px-6 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50"
          >
            Cancel
          </a>
        </div>
      </form>
    </div>
  )
}
