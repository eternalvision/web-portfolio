import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { NextConfig } from 'next'
import i18nextConfig from './next-i18next.config.js'

const projectRoot = dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  i18n: i18nextConfig.i18n,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'spotify-github-profile.kittinanx.com',
        pathname: '/api/view',
      },
    ],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  typescript: {
    tsconfigPath: 'tsconfig.app.json',
  },
  turbopack: {
    root: projectRoot,
  },
}

export default nextConfig
