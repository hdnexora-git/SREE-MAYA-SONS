import type { CategorySlug } from './category'

/** Optional fields stay hidden on the site until real details are supplied. */
export interface Product {
  slug: string
  name: string
  /** Left out when the client has not chosen a category yet. */
  category?: CategorySlug
  /** File name in public/images/products, without the size and extension. */
  image: string
  description?: string
  variants?: string[]
  netQuantity?: string
  packaging?: string
}
