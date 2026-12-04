import type { ProductGroupSlug } from './category'

/** Optional fields stay hidden on the site until real details are supplied. */
export interface Product {
  slug: string
  name: string
  /** One of the 7 product categories on the Products page. */
  group: ProductGroupSlug
  /** File name in public/images/products, without the size and extension. */
  image: string
  /** Other photos of the same pack, shown in the product details. */
  moreImages?: string[]
  description?: string
  variants?: string[]
  netQuantity?: string
  packaging?: string
}
