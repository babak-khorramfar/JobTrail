import { type NextRequest } from 'next/server'
import { saveApplication } from '@/lib/applications'
import { getDataDir } from '@/lib/data-dir'

export async function POST(request: NextRequest) {
  const formData = await request.formData()

  const companyName = formData.get('company_name')
  if (!companyName || typeof companyName !== 'string' || !companyName.trim()) {
    const url = new URL('/applications/new', request.url)
    url.searchParams.set('error', 'Company name is required')
    return Response.redirect(url.toString(), 303)
  }

  const files = (formData.getAll('documents') as unknown[]).filter(
    (f): f is File => f instanceof File && f.size > 0,
  )

  try {
    const appId = await saveApplication(getDataDir(), {
      company_name: companyName,
      posting_url: (formData.get('posting_url') as string) || undefined,
      applied_date: (formData.get('applied_date') as string) || undefined,
      status: (formData.get('status') as string) || 'applied',
      job_description: (formData.get('job_description') as string) || undefined,
      notes: (formData.get('notes') as string) || undefined,
      salary_range: (formData.get('salary_range') as string) || undefined,
      work_location: (formData.get('work_location') as string) || undefined,
      files,
    })
    return Response.redirect(new URL(`/applications/${appId}`, request.url).toString(), 303)
  } catch (err) {
    const url = new URL('/applications/new', request.url)
    url.searchParams.set('error', err instanceof Error ? err.message : 'Failed to save application')
    return Response.redirect(url.toString(), 303)
  }
}
