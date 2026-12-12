export type CategorySlug = 'dry-fruits' | 'spices' | 'sauces' | 'rice' | 'eagle-brand'

export type ProductGroupSlug = 'nuts-dates' | 'saffron' | 'spices' | 'sauces-juices-syrups' | 'creams' | 'rice-flour' | 'eagle-brand' | 'beverages-oils' | 'chocolate'

/** The 9 categories shown as buttons on the Products page. */
export interface ProductGroup {
  slug: ProductGroupSlug
  name: string
}

/** The 4 categories in the menu, footer and homepage, each with its own page. */
export interface Category {
  slug: CategorySlug
  name: string
  description: string
  /** Shown at the top of the category page. */
  intro: string
  /** Left out until a photo is supplied. */
  image?: string
  /** Product categories shown on this page. */
  groups?: ProductGroupSlug[]
  /** Single products shown on this page. */
  products?: string[]
}
