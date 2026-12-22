import { test as base, expect } from '@playwright/test'
import { spawn, type ChildProcess } from 'child_process'
import { once } from 'events'
import { mkdtempSync, rmSync } from 'fs'
import { createServer as createHttpServer, request as httpRequest } from 'http'
import { createServer } from 'net'
import { tmpdir } from 'os'
import { join } from 'path'

export { expect }

interface App {
  url: string
  dataDir: string
  restart(): Promise<void>
}

export async function freePort(): Promise<number> {
  const server = createServer().listen(0)
  await once(server, 'listening')
  const address = server.address()
  server.close()
  if (!address || typeof address === 'string') throw new Error('No free port')
  return address.port
}

/** Starts the app the way the npm scripts do, so tests see the same network settings. */
export async function start(
  port: number,
  dataDir: string,
  command: 'start' | 'dev' = 'start',
): Promise<ChildProcess> {
  const server = spawn(process.execPath, ['scripts/next.cjs', command, '-p', String(port)], {
    env: { ...process.env, JOBTRAIL_DATA_DIR: dataDir },
    stdio: 'inherit',
  })
  try {
    await expect
      .poll(async () => (await fetch(`http://localhost:${port}`).catch(() => null))?.ok, {
        timeout: 20_000,
      })
      .toBe(true)
  } catch (err) {
    await stop(server)
    throw err
  }
  return server
}

export async function stop(server: ChildProcess) {
  if (server.exitCode !== null || server.signalCode !== null) return
  const exited = once(server, 'exit')
  server.kill()
  await exited
}

// The browser follows a redirect without asking `context.route`, so all its traffic also
// goes through this proxy, which only connects to the app.
async function startProxy(appHost: string, blocked: string[]) {
  const proxy = createHttpServer((req, res) => {
    const url = new URL(req.url!)
    if (url.host !== appHost) {
      blocked.push(url.href)
      res.writeHead(403).end()
      return
    }
    const forward = httpRequest(url, { method: req.method, headers: req.headers }, (reply) => {
      res.writeHead(reply.statusCode!, reply.headers)
      reply.pipe(res)
    })
    forward.on('error', () => res.destroy())
    req.pipe(forward)
  })
  // HTTPS and WebSocket traffic asks for a tunnel. The app needs neither.
  proxy.on('connect', (req, socket) => {
    blocked.push(req.url!)
    socket.destroy()
  })
  await once(proxy.listen(0, 'localhost'), 'listening')
  return proxy
}

export const test = base.extend<{ app: App; blocked: string[]; guard: void }>({
  // A production server with its own empty data folder and port. Removed even when a test fails.
  // Playwright requires a destructured first argument.
  // eslint-disable-next-line no-empty-pattern
  app: async ({}, provide) => {
    const dataDir = mkdtempSync(join(tmpdir(), 'jobtrail-e2e-'))
    let server: ChildProcess | undefined
    try {
      const port = await freePort()
      server = await start(port, dataDir)
      await provide({
        url: `http://localhost:${port}`,
        dataDir,
        async restart() {
          await stop(server!)
          server = await start(port, dataDir)
        },
      })
    } finally {
      if (server) await stop(server)
      rmSync(dataDir, { recursive: true, force: true })
    }
  },

  // Playwright requires a destructured first argument.
  // eslint-disable-next-line no-empty-pattern
  blocked: async ({}, provide) => {
    await provide([])
  },

  proxy: async ({ app, blocked }, provide) => {
    const proxy = await startProxy(new URL(app.url).host, blocked)
    const address = proxy.address()
    if (!address || typeof address === 'string') throw new Error('No proxy port')
    try {
      await provide({ server: `http://localhost:${address.port}` })
    } finally {
      proxy.closeAllConnections()
      proxy.close()
    }
  },

  // Aborts every request that leaves the app, then fails the test that made it.
  guard: [
    async ({ context, app, blocked }, provide) => {
      const isApp = (url: string) => new URL(url).host === new URL(app.url).host
      await context.route('**/*', (route) => {
        const url = route.request().url()
        if (isApp(url)) return route.continue()
        blocked.push(url)
        return route.abort('blockedbyclient')
      })
      await context.routeWebSocket(/.*/, (socket) => {
        if (isApp(socket.url())) return void socket.connectToServer()
        blocked.push(socket.url())
        void socket.close()
      })
      await provide()
      expect(blocked, 'requests that tried to leave the app').toEqual([])
    },
    { auto: true },
  ],
})
