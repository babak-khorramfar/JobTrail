'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Field, PrimaryAction } from '@/components/ui/controls'
import { companySearchKey } from '@/shared/company-search-key'
import type { ApplicationSummary } from '@/lib/applications'
import type { Company } from '@/lib/companies'
import type { HomeActivity } from '@/lib/home-activity'

const labels: Record<string, string> = { applied: 'Applied', screening: 'Screening', interview: 'Interview', offer: 'Offer', rejected: 'Rejected', ghosted: 'Ghosted' }
function date(value: string) {
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
}
function Status({ value }: { value: string }) {
  return <span className="jt-status" data-status={value}><span aria-hidden="true">{value === 'screening' ? '◆' : value === 'rejected' ? '×' : '●'}</span> {labels[value] ?? value}</span>
}

export default function CompanySearch({ initialQuery, companies, applications, activity }: {
  initialQuery: string
  companies: Pick<Company, 'id' | 'name'>[]
  applications: ApplicationSummary[]
  activity: HomeActivity[]
}) {
  const [text, setText] = useState(initialQuery)
  const [showAll, setShowAll] = useState(false)
  const query = text.trim()
  const key = companySearchKey(query)
  const byId = new Map(applications.map(app => [app.id, app]))
  const names = new Map(companies.map(company => [company.id, company.name]))
  const ordered = [...companies].sort((a, b) => {
    const ai = activity.findIndex(row => row.company_id === a.id)
    const bi = activity.findIndex(row => row.company_id === b.id)
    return (ai < 0 ? Infinity : ai) - (bi < 0 ? Infinity : bi)
  })
  const results = ordered.filter(company => companySearchKey(company.name).includes(key))
  const visible = query || showAll ? results : results.slice(0, 4)

  return <div className="trail-home">
    <div className="jt-topline"><span>YOUR APPLICATION NOTEBOOK</span><span className="jt-local"><span aria-hidden="true">●</span> Saved on this computer</span></div>
    <div className="jt-intro">
      <div><h1>Did I already<br className="jt-break" /> apply here?</h1><p>Find the company. Pick up where you left off.</p></div>
      <div className="jt-create"><PrimaryAction href="/applications/new">+ New application</PrimaryAction><span>{applications.length} applications · {companies.length} companies</span></div>
    </div>
    <form className="jt-search" role="search" action="/" method="get" onSubmit={event => event.preventDefault()}>
      <Field label="Search companies"><input autoFocus type="search" name="q" value={text} onChange={event => setText(event.target.value)} placeholder="Start with a company name…" /></Field>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <p role="status">{query ? results.length + (results.length === 1 ? ' company found' : ' companies found') : 'Your previous applications, one search away.'}</p>
    </form>
    <div className="jt-workspace">
      <section className="jt-companies" aria-label="Companies">
        <div className="jt-section-title"><h2>{query ? 'Search results' : showAll ? 'All companies' : 'Recent companies'}</h2><span>{String(results.length).padStart(2, '0')}</span></div>
        {visible.map(company => {
          const rows = activity.filter(row => row.company_id === company.id)
          return <details className="jt-company" key={company.id}>
            <summary><span className="jt-company-copy"><strong>{company.name}</strong><small>{rows.length} {rows.length === 1 ? 'application' : 'applications'}{rows[0] && ' · last change ' + date(rows[0].changed)}</small></span>{rows[0] && <Status value={rows[0].status} />}<span className="jt-expand" aria-hidden="true">+</span></summary>
            <div className="jt-company-content">
              {rows.map(row => <Link className="jt-application" key={row.id} href={'/applications/' + row.id}><span>Application #{row.id}<small>Applied {byId.get(row.id)?.applied_date ?? 'date not recorded'}</small></span><Status value={row.status}/><span aria-hidden="true">↗</span></Link>)}
              <Link className="jt-text-link" href={{ pathname:'/applications/new', query: {company:company.name} }}>New application for {company.name} →</Link>
            </div>
          </details>
        })}
        {!visible.length && <div className="jt-empty"><h3>{query ? 'No company matches' : 'Your next chapter starts here.'}</h3><p>{query ? 'Start a new application with this company name already filled in.' : 'Add your first application to start keeping track.'}</p><Link className="jt-text-link" href={{ pathname:'/applications/new', query: { company:query } }}>{query ? 'New application for ' + query : 'Add your first application'} →</Link></div>}
        {!query && results.length > 4 && <button className="jt-show-all" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show recent companies' : 'View all ' + results.length + ' companies'} <span aria-hidden="true">→</span></button>}
      </section>
      <aside className="jt-activity" aria-label="Latest changes">
        <div className="jt-section-title"><h2>Latest changes</h2><span aria-hidden="true">↗</span></div>
        <p className="jt-aside-hint">The latest update to each application.</p>
        <ol>{activity.slice(0, 5).map(row => <li key={row.id}><Link href={'/applications/' + row.id}><time dateTime={row.changed}>{date(row.changed)}</time><strong>{names.get(row.company_id)}</strong><span>{labels[row.status] ?? row.status}</span></Link></li>)}</ol>
        {!activity.length && <p className="jt-aside-hint">Updates will appear here as you go.</p>}
        <div className="jt-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/></svg><div><strong>A little more peace of mind.</strong><p>Your applications and documents stay on this computer.</p></div></div>
      </aside>
    </div>
    <details className="jt-history"><summary>Application history <span>{applications.length}</span></summary>
      <div className="jt-table-scroll"><table><thead><tr><th>Company</th><th>Status</th><th>Applied</th><th>Posting</th></tr></thead><tbody>{applications.map(app => <tr key={app.id}><td><Link href={'/applications/' + app.id}>{app.company_name}</Link></td><td><Status value={app.status}/></td><td>{app.applied_date ?? '—'}</td><td>{app.posting_url ? <a href={app.posting_url} target="_blank" rel="noopener noreferrer">View ↗</a> : '—'}</td></tr>)}</tbody></table></div>
    </details>
  </div>
}
