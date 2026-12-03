import type { Product } from '../types/product'

// Names and quantities are copied from the supplied pack photos.
export const products: Product[] = [
  { slug: 'gods-own-walnuts', name: "God's Own Walnuts, Extra Light Halves", category: 'dry-fruits', image: 'gods-own-walnuts' },
  { slug: 'siddhi-saffron', name: 'Siddhi Brand Saffron', category: 'spices', image: 'siddhi-saffron' },
  { slug: 'everest-chicken-masala', name: 'Everest Chicken Masala', category: 'spices', image: 'everest-chicken-masala' },
  { slug: 'knorr-aromat-seasoning-powder', name: 'Knorr Aromat Seasoning Powder', category: 'spices', image: 'knorr-aromat-seasoning-powder' },
  { slug: 'chings-dark-soy-sauce', name: "Ching's Secret Dark Soy Sauce", category: 'sauces', image: 'chings-dark-soy-sauce' },
  { slug: 'eagle-brand-corn-starch', name: 'Eagle Brand Corn Starch', category: 'corn-flour', image: 'eagle-brand-corn-starch', netQuantity: '200 g' },
  // Category pending: neither of these fits the four approved categories.
  { slug: 'india-gate-classic-basmati-rice', name: 'India Gate Classic Basmati Rice', image: 'india-gate-classic-basmati-rice' },
  { slug: 'malas-black-currant-crush', name: "Mala's Black Currant Crush", image: 'malas-black-currant-crush', netQuantity: '750 ml' },
]
