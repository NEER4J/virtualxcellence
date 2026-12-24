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
  async redirects() {
    return [
      { source: '/services', destination: '/solutions', permanent: true },
      { source: '/case-studies', destination: '/work', permanent: true },
      { source: '/portfolio', destination: '/work', permanent: true },
      { source: '/blog', destination: '/insights', permanent: true },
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
