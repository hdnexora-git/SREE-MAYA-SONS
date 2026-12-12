import type { Category, ProductGroup } from '../types/category'
import type { Product } from '../types/product'

export const productGroups: ProductGroup[] = [
  { slug: 'nuts-dates', name: 'Nuts & Dates' },
  { slug: 'saffron', name: 'Saffron' },
  { slug: 'spices', name: 'Spices' },
  { slug: 'sauces-juices-syrups', name: 'Sauces, Juices & Syrups' },
  { slug: 'creams', name: 'Creams' },
  { slug: 'rice-flour', name: 'Rice & Flour' },
  { slug: 'eagle-brand', name: 'Eagle Brand' },
  { slug: 'beverages-oils', name: 'Beverages & Oils' },
  { slug: 'chocolate', name: 'Chocolate' },
]

export const groupName = (p: Product) => productGroups.find((g) => g.slug === p.group)?.name ?? ''

export const categories: Category[] = [
  { slug: 'dry-fruits', name: 'Dry Fruits', description: 'Dry fruits and nuts for home and business.', intro: 'Looking for dry fruits in Coimbatore? Enquire for your home, or ask about wholesale dry fruits for your shop or restaurant.', image: 'nuts-dates-range', groups: ['nuts-dates'] },
  { slug: 'spices', name: 'Spices', description: 'Spices, masalas and seasonings for daily cooking.', intro: 'A range of spices, masalas and seasonings from a wholesale and retail spices supplier in Coimbatore. Ask us about quantities for your kitchen or business.', image: 'everest-spices-range', groups: ['spices'] },
  { slug: 'sauces', name: 'Sauces & Juices', description: 'Sauces & Juices for home and business kitchens.', intro: 'We take sauces enquiries from homes, shops and restaurants in Coimbatore.', image: 'sauces-juices-range', groups: ['sauces-juices-syrups'] },
  { slug: 'rice', name: 'Rices', description: 'India Gate, Unity and Akshita basmati rice in several varieties.', intro: 'India Gate, Unity and Akshita basmati rice in retail packs and 20 kg bags, for homes, hotels and restaurants. Ask our Coimbatore store about retail packs or bulk supply.', image: 'rice-range', products: ['india-gate-feast-rozzana-basmati-rice', 'india-gate-classic-basmati-rice', 'india-gate-super-basmati-rice', 'india-gate-pulav-basmati-rice', 'india-gate-dubar-basmati-rice', 'india-gate-dubar-basmati-rice-bag', 'india-gate-tibar-basmati-rice', 'india-gate-feast-rozzana-basmati-rice-20kg', 'india-gate-super-basmati-rice-22kg', 'india-gate-dubar-basmati-rice-20kg', 'india-gate-tibar-basmati-rice-20kg', 'india-gate-jeera-rice', 'unity-biryani-basmati-rice', 'akshita-basmati-rice', 'akshita-basmati-rice-2'] },
  { slug: 'eagle-brand', name: 'Eagle Brand', description: 'Our own brand: corn starch, corn flour, RB soda and more.', intro: 'Eagle Brand is our own range from Sree Maya & Sons: corn starch, corn flour, RB soda and flour & spice mix. Contact our Coimbatore store for retail packs or bulk supply.', image: 'eagle-brand-range', groups: ['eagle-brand'] },
]

/** Products shown on one of the 4 category pages. */
export function inCategory(category: Category, p: Product) {
  return Boolean(category.groups?.includes(p.group) || category.products?.includes(p.slug))
}
