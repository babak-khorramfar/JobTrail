import { Field, PrimaryAction } from '@/components/ui/controls'
import Link from 'next/link'
import Documents from './documents'
import './new-application.css'

const STATUSES = ['applied', 'screening', 'interview', 'offer', 'rejected', 'ghosted'] as const

export default async function NewApplicationPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; company?: string | string[] }>
}) {
  const { error, company } = await searchParams
  const companyName = typeof company === 'string' ? company : ''

  return (
    <div className="new-application">
      <Link href="/" className="home-link">
        ← Home
      </Link>
      <h1>New application</h1>
      {error && <p role="alert">{error}</p>}
      <form method="POST" action="/api/applications" encType="multipart/form-data">
        <section>
          <h2>1. Company</h2>
          <Field label="Company name">
            <input id="company_name" name="company_name" defaultValue={companyName} required />
          </Field>
        </section>

        <section>
          <h2>2. Posting</h2>
          <Field label="Link (optional)">
            <input
              id="posting_url"
              name="posting_url"
              type="url"
              placeholder="https://company.com/careers/role"
            />
          </Field>
          <div className="posting-row">
            <Field label="Applied date">
              <input id="applied_date" name="applied_date" type="date" />
            </Field>
            <Field label="Status">
              <select id="status" name="status">
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <fieldset>
            <legend>Salary range</legend>
            <div className="salary">
              <input aria-label="Minimum salary" name="salary_min" placeholder="Min" />
              <input aria-label="Maximum salary" name="salary_max" placeholder="Max" />
              <input aria-label="Currency" name="currency" placeholder="USD" />
            </div>
          </fieldset>
          <Field label="Work location">
            <input
              id="work_location"
              name="work_location"
              placeholder="e.g. Remote, hybrid or on-site"
            />
          </Field>
        </section>

        <section>
          <h2>3. Documents</h2>
          <Documents />
        </section>
        <section>
          <h2>4. Job description</h2>
          <Field label="Description">
            <textarea
              id="job_description"
              name="job_description"
              rows={5}
              placeholder="Paste as much as you like"
            />
          </Field>
        </section>
        <section>
          <h2>5. Notes</h2>
          <Field label="Personal notes">
            <textarea
              id="notes"
              name="notes"
              rows={4}
              placeholder="Questions to ask, referral details, or first impressions"
            />
          </Field>
        </section>
        <div className="actions">
          <Link href="/">Cancel</Link>
          <PrimaryAction>Save application</PrimaryAction>
        </div>
      </form>
    </div>
  )
}
