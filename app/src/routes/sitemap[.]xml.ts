import { createFileRoute } from '@tanstack/react-router'
import { products } from '../components/site/data'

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

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          entry('/', '1.0', 'weekly'),
          entry('/tienda', '0.9', 'weekly'),
          entry('/cuenta/entrar', '0.5', 'monthly'),
          entry('/cuenta/registro', '0.5', 'monthly'),
          // Every product page is a real, indexable URL. Filtered catalog views
          // are deliberately absent: they are the same twelve pieces in another
          // order, so listing them would only invite duplicate-content crawling.
          ...products.map((product) => entry(`/tienda/${product.slug}`, '0.8', 'monthly')),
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
