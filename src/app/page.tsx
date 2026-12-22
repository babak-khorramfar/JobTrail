import { getDb } from '@/lib/db'
import { getDataDir } from '@/lib/data-dir'
import { getHomeData } from '@/lib/home'
import HomeSearch from './home-search'
import './home.css'

// Read the local database on every request.
export const dynamic = 'force-dynamic'

export default function HomePage() {
  const { companies, activity } = getHomeData(getDb(getDataDir()))
  return <HomeSearch companies={companies} activity={activity} />
}
