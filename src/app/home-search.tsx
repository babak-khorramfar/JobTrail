'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { companySearchKey } from '@/lib/company-search-key'
import type { HomeActivity, HomeCompany } from '@/lib/home'

const STATUS_LABEL: Record<string, string> = {
  applied: 'Applied',
  screening: 'Screening',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  ghosted: 'Ghosted',
}

const STATUS_MARK: Record<string, string> = {
  applied: '●',
  screening: '◆',
  interview: '◆',
  offer: '✓',
  rejected: '×',
  ghosted: '–',
}

function dateLabel(date: string | null) {
  return date
    ? new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        timeZone: 'UTC',
      }).format(new Date(date))
    : null
}

function StatusBadge({ status }: { status: string | null }) {
  if (!status) return null
  return (
    <span className={`home-status home-status-${status}`}>
      <span aria-hidden="true">{STATUS_MARK[status] ?? '–'}</span>
      {STATUS_LABEL[status] ?? status}
    </span>
  )
}

function CompanyRow({ company, match }: { company: HomeCompany; match: boolean }) {
  const date = dateLabel(company.last_change)
  return (
    <li>
      <Link
        href={`/companies/${company.id}`}
        className={match ? 'home-company home-company-match' : 'home-company'}
        prefetch={false}
      >
        <span className="home-company-copy">
          <span className="home-company-name">{company.name}</span>
          <span className="home-meta">
            {match
              ? [
                  `${company.application_count} application${company.application_count === 1 ? '' : 's'}`,
                  date ? `last change ${date}` : null,
                  company.status ? (STATUS_LABEL[company.status] ?? company.status) : null,
                ]
                  .filter(Boolean)
                  .join(' · ')
              : (date ?? 'No applications yet')}
          </span>
        </span>
        <StatusBadge status={company.status} />
      </Link>
    </li>
  )
}

export default function HomeSearch({
  companies,
  activity,
}: {
  companies: HomeCompany[]
  activity: HomeActivity[]
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const trimmed = query.trim()
  const key = companySearchKey(trimmed)
  const matches = trimmed
    ? companies.filter((company) => companySearchKey(company.name).includes(key))
    : []
  const matchIds = new Set(matches.map((company) => company.id))
  const recent = companies
    .filter((company) => company.last_change && !matchIds.has(company.id))
    .sort((a, b) => b.last_change!.localeCompare(a.last_change!) || b.id - a.id)
    .slice(0, 3)

  return (
    <div className="jobtrail-home">
      <h1>Did I already apply here?</h1>
      <label className="home-search-label" htmlFor="company-search">
        Search companies
      </label>
      <div className="home-search-control">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 5 5" />
        </svg>
        <input
          ref={inputRef}
          id="company-search"
          type="search"
          placeholder="Search companies"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {trimmed && (
        <section className="home-matches" aria-labelledby="matching-companies">
          <div className="home-section-heading">
            <h2 id="matching-companies">Matching companies</h2>
            <span role="status">
              {matches.length} {matches.length === 1 ? 'match' : 'matches'}
            </span>
          </div>
          {matches.length ? (
            <ul className="home-matches-list">
              {matches.map((company) => (
                <CompanyRow key={company.id} company={company} match />
              ))}
            </ul>
          ) : (
            <div className="home-empty">
              <p>No company matches</p>
              <Link
                className="home-create-link"
                href={`/applications/new?company=${encodeURIComponent(trimmed)}`}
              >
                New application for {trimmed}
              </Link>
            </div>
          )}
        </section>
      )}

      <section className="home-recent" aria-labelledby="recent-companies">
        <h2 id="recent-companies">{trimmed ? 'Other recent companies' : 'Recent companies'}</h2>
        {recent.length ? (
          <ul>
            {recent.map((company) => (
              <CompanyRow key={company.id} company={company} match={false} />
            ))}
          </ul>
        ) : (
          <p className="home-empty">No recent companies.</p>
        )}
      </section>

      <section className="home-activity" aria-labelledby="recent-activity">
        <h2 id="recent-activity">Recent activity</h2>
        {activity.length ? (
          <ul>
            {activity.map((event) => (
              <li key={event.id}>
                <time dateTime={event.changed_at}>{dateLabel(event.changed_at)}</time>
                <Link href={`/applications/${event.application_id}`} prefetch={false}>
                  {event.company_name}
                </Link>
                <span>
                  {event.status === 'applied'
                    ? 'Applied'
                    : `Status changed to ${STATUS_LABEL[event.status] ?? event.status}`}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="home-empty">No recent activity.</p>
        )}
      </section>
    </div>
  )
}
