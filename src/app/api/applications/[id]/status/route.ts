import { type NextRequest } from 'next/server'
import { updateStatus } from '@/lib/applications'
import { getDataDir } from '@/lib/data-dir'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const formData = await request.formData()
  const status = formData.get('status') as string

  try {
    updateStatus(getDataDir(), parseInt(id, 10), status)
  } catch {
    // Redirect back even on error; status is preserved in DB
  }

  return Response.redirect(new URL(`/applications/${id}`, request.url).toString(), 303)
}
