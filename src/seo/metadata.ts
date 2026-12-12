import { business } from '../data/business'

/** The live web address, from VITE_SITE_URL in .env. Empty until the domain is chosen. */
export const siteUrl = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '')

export interface PageMeta { title: string; description: string }

const at = `${business.name}, ${business.city}`

/** One entry for each page that search engines should list. */
export const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Sree Maya & Sons | Dry Fruits & Spices in Coimbatore',
    description: 'Explore quality dry fruits, spices, corn flour and sauces at Sree Maya & Sons. Wholesale and retail enquiries in Coimbatore. Contact us today.',
  },
  '/about-us/': {
    title: `About Us | ${at}`,
    description: 'Sree Maya & Sons supplies dry fruits, spices, sauces and corn flour to homes and businesses from Rangai Gounder Street, Coimbatore.',
  },
  '/products/': {
    title: `Our Products & Brands | ${at}`,
    description: 'Browse dry fruits, spices, corn flour and other food products from Sree Maya & Sons, Coimbatore. Search and enquire on WhatsApp.',
  },
  '/dry-fruits/': {
    title: 'Dry Fruits in Coimbatore, Wholesale & Retail | Sree Maya & Sons',
    description: 'Dry fruits and nuts in Coimbatore for homes, shops and restaurants. Ask Sree Maya & Sons about wholesale and retail orders.',
  },
  '/spices/': {
    title: 'Spices Supplier in Coimbatore | Sree Maya & Sons',
    description: 'Masalas, chilli powder and seasonings from Sree Maya & Sons, a wholesale and retail spices supplier in Coimbatore, Tamil Nadu.',
  },
  '/sauces/': {
    title: 'Sauces, Wholesale & Retail in Coimbatore | Sree Maya & Sons',
    description: 'Looking for a sauces supplier in Coimbatore? Call Sree Maya & Sons to ask about sauces for your home, shop or restaurant.',
  },
  '/rice/': {
    title: 'Basmati Rice in Coimbatore, Wholesale & Retail | Sree Maya & Sons',
    description: 'India Gate, Unity and Akshita basmati rice, retail packs and 20 kg bags, at Sree Maya & Sons, Coimbatore. Wholesale and retail enquiries for homes, hotels and restaurants.',
  },
  '/eagle-brand/': {
    title: 'Eagle Brand Corn Starch & Corn Flour | Sree Maya & Sons, Coimbatore',
    description: 'Eagle Brand corn starch, corn flour, RB soda and flour & spice mix from Sree Maya & Sons, Coimbatore. Wholesale and retail enquiries.',
  },
  '/contact/': {
    title: `Contact Us | ${at}`,
    description: 'Call +91 63800 37716 or visit Sree Maya & Sons at 915, Rangai Gounder Street, Coimbatore – 641001, Tamil Nadu.',
  },
}

export const notFound: PageMeta = { title: `Page not found | ${business.name}`, description: 'This page does not exist.' }

export function pageMeta(path: string) {
  const key = path.endsWith('/') ? path : `${path}/`
  return { ...(pages[key] ?? notFound), found: key in pages, canonical: siteUrl && key in pages ? siteUrl + key : '' }
}

