import { business } from '../data/business'
import { categories } from '../data/categories'
import { siteUrl } from './metadata'

/** Business details for search engines. Only confirmed facts are included. */
export function structuredData(path: string): object[] {
  const items: object[] = []
  if (path === '/' || path === '/contact/') {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'Store',
      name: business.name,
      telephone: business.phone,
      ...(siteUrl && { '@id': `${siteUrl}/#business`, url: `${siteUrl}/`, logo: `${siteUrl}/images/brand/eagle-brand-logo.webp` }),
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.street,
        addressLocality: business.city,
        postalCode: business.postalCode,
        addressRegion: business.state,
        addressCountry: 'IN',
      },
    })
  }
  const category = categories.find((c) => path === `/${c.slug}/`)
  // Breadcrumb data needs full web addresses, so it waits for the domain.
  if (category && siteUrl) {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ['Products', '/products/'], [category.name, path]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: siteUrl + p })),
    })
  }
  return items
}
