export type CategorySlug = 'dry-fruits' | 'spices' | 'sauces' | 'corn-flour'

export interface Category {
  slug: CategorySlug
  name: string
  description: string
  /** Left out until a photo is supplied. */
  image?: string
}
