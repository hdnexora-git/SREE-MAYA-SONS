import { business } from '../data/business'
import { pageMeta, siteUrl } from './metadata'
import { structuredData } from './structuredData'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** The head tags for one page. Used by the build and while browsing. */
export function headTags(path: string): string {
  const { title, description, canonical, found } = pageMeta(path)
  const meta = (attr: string, name: string, content: string) => `<meta data-seo ${attr}="${name}" content="${esc(content)}">`
  if (!found) return `<title>${esc(title)}</title>${meta('name', 'robots', 'noindex')}`
  return [
    `<title>${esc(title)}</title>`,
    meta('name', 'description', description),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', business.name),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    ...(canonical ? [
      `<link data-seo rel="canonical" href="${esc(canonical)}">`,
      meta('property', 'og:url', canonical),
      meta('property', 'og:image', `${siteUrl}/images/products/eagle-brand-corn-starch-900.webp`),
    ] : []),
    ...structuredData(path).map((d) => `<script data-seo type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ')
}
