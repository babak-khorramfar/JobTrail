import { NextResponse, type NextRequest } from 'next/server'

const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/

/** Refuses requests under another host name, and changes sent by another website. */
export function proxy(request: NextRequest) {
  const isLocal = LOCAL_HOST.test(request.headers.get('host') ?? '')
  const isRead = request.method === 'GET' || request.method === 'HEAD'
  if (isLocal && isRead) return NextResponse.next()
  return new Response('Forbidden', { status: 403 })
}

// Next.js cuts request bodies over 10 MB when a proxy handles them, which would damage
// uploads. So this matches only suspicious requests, and the app's own forms skip it.
// The values must be literals: Next.js reads them at build time.
export const config = {
  matcher: [
    {
      source: '/:path*',
      missing: [
        { type: 'header', key: 'host', value: '(localhost|127\\.0\\.0\\.1|\\[::1\\])(:\\d+)?' },
      ],
    },
    {
      source: '/:path*',
      has: [{ type: 'header', key: 'sec-fetch-site', value: '(cross-site|same-site)' }],
    },
    {
      source: '/:path*',
      has: [{ type: 'header', key: 'origin' }],
      missing: [
        {
          type: 'header',
          key: 'origin',
          value: 'http://(localhost|127\\.0\\.0\\.1|\\[::1\\])(:\\d+)?',
        },
      ],
    },
  ],
}
