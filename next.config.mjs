// Pages left over from the original website template (sample teams, reviews and portfolios).
const templateSites = ['ai-agency', 'creative-agency', 'design-agency', 'digital-agency', 'marketing-agency'];

const saudiArticles = ['saudi-data-questions-for-suppliers', 'saudi-personal-data-transfer-assessment', 'saudi-procurement-law-bidders', 'zatca-phase-2-erp-integration'];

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
      { source: '/in/:path*', headers: [{ key: 'Content-Language', value: 'en-IN' }] },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
  // The main English site has plain addresses (/about). Its pages live in the same place as the other versions, under /en.
  async rewrites() {
    const own = ['_next', '_vercel', 'api', 'admin', 'assets', 'videos', 'en', 'in', 'ar', ...templateSites].join('|');
    return {
      beforeFiles: [
        { source: '/', destination: '/en' },
        { source: '/insights/feed.xml', destination: '/en/insights/feed.xml' },
        { source: `/:path((?!(?:${own})(?:/|$))[^.]+)`, destination: '/en/:path' },
      ],
    };
  },
  async redirects() {
    return [
      // One address per page: /en is only used inside the server.
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      // Everything about Saudi Arabia moved to the Arabic site.
      ...['', '/in'].flatMap((v) => [
        { source: `${v}/saudi-arabia-gcc`, destination: '/ar/saudi-arabia-gcc', permanent: true },
        ...saudiArticles.map((slug) => ({ source: `${v}/insights/${slug}`, destination: `/ar/insights/${slug}`, permanent: true })),
      ]),
      { source: '/insights/topics/canada-saudi-rules', destination: '/insights/topics/canada-rules', permanent: true },
      ...['', '/in', '/ar'].map((v) => ({ source: `${v}/services`, destination: `${v}/solutions`, permanent: true })),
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
