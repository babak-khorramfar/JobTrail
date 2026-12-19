import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  serverExternalPackages: ['better-sqlite3'],
  // Prevent Next.js from appending to AGENTS.md (the repo uses it for BMAD)
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
