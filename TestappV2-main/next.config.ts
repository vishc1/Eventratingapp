import type { NextConfig } from 'next'
import withPWA from 'next-pwa'

const nextConfig: NextConfig = {
  // Remove 'standalone' for Vercel - it's not needed and causes issues with PWA
  // Vercel handles the output mode automatically
}

// Wrap the config with PWA
// Note: Next.js 16+ uses Turbopack by default, but next-pwa requires webpack
// We force webpack mode via the build command: "next build --webpack"
export default withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development', // Disable PWA in development
})(nextConfig)
