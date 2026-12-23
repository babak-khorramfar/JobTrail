import { readFileSync } from 'fs'
import { request, type IncomingHttpHeaders } from 'http'
import { connect } from 'net'
import { networkInterfaces } from 'os'
import { expect, freePort, start, stop, test } from './fixtures'

function accepts(host: string, port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = connect({ host, port, timeout: 2_000 })
    const finish = (connected: boolean) => {
      socket.destroy()
      resolve(connected)
    }
    socket.on('connect', () => finish(true))
    socket.on('error', () => finish(false))
    socket.on('timeout', () => finish(false))
  })
}

for (const command of ['start', 'dev'] as const) {
  test(`npm run ${command} only accepts connections from this computer`, async ({ app }) => {
    // Link-local IPv6 addresses need a zone to connect, so they are left out.
    const addresses = Object.values(networkInterfaces())
      .flatMap((list) => list ?? [])
      .filter(({ internal, address }) => !internal && !address.startsWith('fe80'))
      .map(({ address }) => address)
    test.skip(addresses.length === 0, 'This computer has no network address to try.')

    const port = await freePort()
    const server = await start(port, app.dataDir, command)
    try {
      expect(await accepts('localhost', port)).toBe(true)
      for (const address of addresses) {
        expect(await accepts(address, port), `${command} on ${address}`).toBe(false)
      }
    } finally {
      await stop(server)
    }
  })
}

interface Reply {
  status: number
  headers: IncomingHttpHeaders
  body: Buffer
}

/** Sends the headers as given. `fetch` does not allow a custom Host header. */
function send(url: string, headers: Record<string, string>, form?: FormData): Promise<Reply> {
  return new Promise((resolve, reject) => {
    const body = form && new Response(form)
    const type = body?.headers.get('content-type')
    const req = request(
      url,
      {
        method: form ? 'POST' : 'GET',
        headers: { ...headers, ...(type && { 'content-type': type }) },
      },
      (res) => {
        const chunks: Buffer[] = []
        res.on('data', (chunk: Buffer) => chunks.push(chunk))
        res.on('end', () =>
          resolve({ status: res.statusCode!, headers: res.headers, body: Buffer.concat(chunks) }),
        )
      },
    )
    req.on('error', reject)
    if (body) void body.arrayBuffer().then((bytes) => req.end(Buffer.from(bytes)), reject)
    else req.end()
  })
}

function applicationForm(companyName: string): FormData {
  const form = new FormData()
  form.set('company_name', companyName)
  form.set('documents', new File(['fake document'], 'fake.txt', { type: 'text/plain' }))
  return form
}

test('only answers to the host names of this computer', async ({ app }) => {
  const { port } = new URL(app.url)
  const saved = await send(`${app.url}/api/applications`, {}, applicationForm('Example Fake Co'))
  expect(saved.status).toBe(303)

  const paths = ['/', '/applications/new', '/applications/1', '/api/documents/1']
  for (const path of paths) {
    for (const host of ['localhost', '127.0.0.1', '[::1]']) {
      const reply = await send(app.url + path, { host: `${host}:${port}` })
      expect(reply.status, `${path} as ${host}`).toBe(200)
    }
    for (const host of ['other-site.example', 'localhost.other-site.example', '192.0.2.1']) {
      const reply = await send(app.url + path, { host: `${host}:${port}` })
      expect(reply.status, `${path} as ${host}`).toBe(403)
      expect(reply.body.toString()).toBe('Forbidden')
    }
  }
})

test('refuses changes sent by another website', async ({ app }) => {
  const own = { origin: app.url, 'sec-fetch-site': 'same-origin' }
  const saved = await send(`${app.url}/api/applications`, own, applicationForm('Example Fake Co'))
  expect(saved.status).toBe(303)

  const status = new FormData()
  status.set('status', 'rejected')
  const foreign: Record<string, string>[] = [
    { origin: 'https://other-site.example', 'sec-fetch-site': 'cross-site' },
    { origin: 'https://other-site.example' },
    { origin: 'http://localhost.other-site.example' },
    { origin: 'null' },
    { 'sec-fetch-site': 'cross-site' },
    // Another port on this computer is the same site, but not this app.
    { origin: 'http://localhost:1', 'sec-fetch-site': 'same-site' },
  ]
  for (const headers of foreign) {
    const name = JSON.stringify(headers)
    const create = await send(`${app.url}/api/applications`, headers, applicationForm('Foreign Co'))
    expect(create.status, `create with ${name}`).toBe(403)
    const update = await send(`${app.url}/api/applications/1/status`, headers, status)
    expect(update.status, `update with ${name}`).toBe(403)
  }

  const home = (await send(app.url, {})).body.toString()
  expect(home).toContain('Example Fake Co')
  expect(home).not.toContain('Foreign Co')
  const history = (await send(`${app.url}/applications/1`, {})).body.toString()
  expect(history).toContain('applied</span>')
  expect(history).not.toContain('rejected</span>')

  // Following a link from another website only reads, so it still works.
  expect((await send(app.url, { 'sec-fetch-site': 'cross-site' })).status).toBe(200)
})

// Next.js cuts request bodies over 10 MB when they pass through a proxy.
test('keeps a document over 10 MB unchanged', async ({ page, app }) => {
  const large = Buffer.alloc(
    12 * 1024 * 1024,
    Buffer.from(Array.from({ length: 251 }, (_, i) => i)),
  )
  await page.goto(`${app.url}/applications/new`)
  await page.getByLabel('Company name').fill('Example Fake Co')
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'fake-large.pdf', mimeType: 'application/pdf', buffer: large })
  await page.getByRole('button', { name: 'Save application' }).click()

  const downloading = page.waitForEvent('download')
  await page.getByRole('link', { name: 'fake-large.pdf' }).click()
  const download = await downloading
  expect(readFileSync(await download.path()).equals(large)).toBe(true)
})
