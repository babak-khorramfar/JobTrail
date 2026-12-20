import CompanySearch from './company-search'
import { searchCompanies } from '@/lib/companies'
import { getDb } from '@/lib/db'
import { listApplications } from '@/lib/applications'
import { getDataDir } from '@/lib/data-dir'

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { q } = await searchParams
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? ''
  const dataDir = getDataDir()
  const companies = searchCompanies(getDb(dataDir), '').map(({ id, name }) => ({ id, name }))

  return (
    <CompanySearch initialQuery={query} companies={companies} applications={listApplications(dataDir)} />
  )
}
