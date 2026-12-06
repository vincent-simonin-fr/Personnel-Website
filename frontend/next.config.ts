import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  compiler: {},
  crossOrigin: 'anonymous',
  compress: true,
  devIndicators: false,
  images: {
    // AVIF first (-26 to -35% vs WebP on the contact photo), WebP fallback.
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // Inline the (small, ~15 KB gzip) CSS into the HTML: no render-blocking stylesheet
    // request before first paint. Production builds only.
    inlineCss: true,
    // app/global-not-found.tsx: the root layout lives in [locale], see that file.
    globalNotFound: true,
  },
  // Keep the dev branch's site (Vercel preview) out of search results. A header, not a
  // robots.txt Disallow: crawlers must still fetch the page to see the noindex. Here
  // rather than in proxy.ts, which skips files (robots.txt, sitemap.xml, OG images).
  async headers() {
    if (process.env.VERCEL_ENV !== 'preview') return []
    return [
      { source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ]
  },
}

// https://nextjs.org/docs/app/guides/package-bundling
// For build optimization, produce report when npm run build
// To use change below export default withBundleAnalyzer(nextConfig)
// const withBundleAnalyzer = require('@next/bundle-analyzer')({
//   enabled: process.env.ANALYZE === 'true',
// })

export default nextConfig
// export default withBundleAnalyzer(nextConfig)
