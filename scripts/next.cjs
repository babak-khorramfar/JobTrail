// Set this before loading Next.js on every platform, including Windows cmd.exe.
process.env.NEXT_TELEMETRY_DISABLED = '1'
// Next.js listens on every network address by default. Keep the app on this computer.
if (['dev', 'start'].includes(process.argv[2])) process.argv.splice(3, 0, '-H', 'localhost')
require('next/dist/bin/next')
