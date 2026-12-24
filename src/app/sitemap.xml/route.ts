import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { allPaths } from '@/content/pages'
import { company } from '@/content/company'

export const dynamic = 'force-dynamic'

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Pages added in the admin SEO panel. The sitemap still works if the database doesn't. */
async function adminPaths(): Promise<string[]> {
  try {
    const { data, error } = await createClient().from('seo_pages').select('page_path').eq('sitemap_included', true)
    if (error) throw error
    return (data || []).map((p) => String(p.page_path))
  } catch (error) {
    console.error('Sitemap: could not read seo_pages:', error)
    return []
  }
}

/** Old addresses that now redirect must not be listed. */
const retired = /^\/(services|home|(ai|creative|design|digital|marketing)-agency(\/.*)?)$/

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || company.url
  const paths = ['/'].concat(allPaths(), (await adminPaths()).filter((p) => p.startsWith('/') && !retired.test(p)))
  const unique = paths.filter((p, i) => paths.indexOf(p) === i)
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map((p) => `  <url><loc>${escapeXml(baseUrl + (p === '/' ? '' : p))}</loc></url>`).join('\n')}
</urlset>`
  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  })
}
