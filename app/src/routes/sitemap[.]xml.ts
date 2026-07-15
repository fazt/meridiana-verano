import { createFileRoute } from '@tanstack/react-router'
import { supabaseServer } from '../lib/supabase.server'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin
        const today = new Date().toISOString().split('T')[0]

        const entry = (path: string, priority: string, changefreq: string) =>
          [
            '  <url>',
            `    <loc>${origin}${path}</loc>`,
            `    <lastmod>${today}</lastmod>`,
            `    <changefreq>${changefreq}</changefreq>`,
            `    <priority>${priority}</priority>`,
            '  </url>',
          ].join('\n')

        // The catalog is editable now, so the sitemap asks the database rather
        // than trusting a list in the source. Unpublishing a piece drops it from
        // here on the next crawl, which is the whole point of unpublishing it.
        // RLS already limits this to published rows.
        const supabase = supabaseServer()
        const { data } = await supabase
          .from('products')
          .select('slug')
          .eq('published', true)
          .order('position', { ascending: true })

        const slugs = (data ?? []).map((row) => row.slug as string)

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          entry('/', '1.0', 'weekly'),
          entry('/tienda', '0.9', 'weekly'),
          entry('/cuenta/entrar', '0.5', 'monthly'),
          entry('/cuenta/registro', '0.5', 'monthly'),
          // Filtered catalog views are deliberately absent: they are the same
          // pieces in another order, so listing them would only invite
          // duplicate-content crawling. The panel is noindex and never listed.
          ...slugs.map((slug) => entry(`/tienda/${slug}`, '0.8', 'monthly')),
          '</urlset>',
        ].join('\n')

        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
