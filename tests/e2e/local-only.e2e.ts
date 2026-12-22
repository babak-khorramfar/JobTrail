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
