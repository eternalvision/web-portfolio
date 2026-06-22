import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'cs', 'ru', 'uk'],
    localeDetection: false,
  },
  turbopack: {
    root: process.cwd(),
  },
}

export default nextConfig
