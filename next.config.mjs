// Pages left over from the original website template (sample teams, reviews and portfolios).
const templateSites = ['ai-agency', 'creative-agency', 'design-agency', 'digital-agency', 'marketing-agency'];

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true
  },
  env: {
    // Ensure environment variables are available
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  },
  poweredByHeader: false,
  // Titles and descriptions go in the first response for every visitor and crawler, not in a later chunk.
  htmlLimitedBots: /.*/,
  // The articles are read from disk when a page is refreshed on the server.
  outputFileTracingIncludes: { '/**': ['./content/insights/**/*'] },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        ],
      },
      // Photos and videos keep their name when they change, so browsers check again after a week.
      ...['/assets/:path*', '/videos/:path*'].map((source) => ({ source, headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] })),
      { source: '/ar/:path*', headers: [{ key: 'Content-Language', value: 'ar' }] },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/services', destination: '/solutions', permanent: true },
      { source: '/case-studies', destination: '/work', permanent: true },
      { source: '/portfolio', destination: '/work', permanent: true },
      { source: '/blog', destination: '/insights', permanent: true },
      { source: '/blog/:slug', destination: '/insights/:slug', permanent: true },
      { source: '/industries/financial-services', destination: '/industries/finance', permanent: true },
      { source: '/industries/retail-ecommerce', destination: '/industries/retail', permanent: true },
      { source: '/test.html', destination: '/', permanent: true },
      ...templateSites.flatMap((site) => [
        { source: `/${site}/portfolio:rest*`, destination: '/work', permanent: true },
        { source: `/${site}/blog:rest*`, destination: '/insights', permanent: true },
        { source: `/${site}/service:rest*`, destination: '/solutions', permanent: true },
        { source: `/${site}/about`, destination: '/about', permanent: true },
        { source: `/${site}/team`, destination: '/about/leadership', permanent: true },
        { source: `/${site}/contact`, destination: '/contact', permanent: true },
        { source: `/${site}/:rest*`, destination: '/', permanent: true },
      ]),
    ];
  },
};

export default nextConfig;
