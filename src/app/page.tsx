import CompanySearch from './company-search'
import { getHomeActivity } from '@/lib/home-activity'
import { searchCompanies } from '@/lib/companies'
import { getDb } from '@/lib/db'
import { listApplications } from '@/lib/applications'
import { getDataDir } from '@/lib/data-dir'
import './home.css'

export const dynamic = 'force-dynamic'

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? ''
  const dataDir = getDataDir()
  const db = getDb(dataDir)
  const companies = searchCompanies(db, '').map(({ id, name }) => ({ id, name }))
  const activity = getHomeActivity(dataDir)

  return (
    <CompanySearch initialQuery={query} companies={companies} applications={listApplications(dataDir)} activity={activity} />
  )
}
