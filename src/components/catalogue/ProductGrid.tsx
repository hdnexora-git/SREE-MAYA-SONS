import { useState } from 'react'
import { categories } from '../../data/categories'
import type { Product } from '../../types/product'
import { productMessage, whatsappLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon'
import { ProductImage } from './ProductImage'
import { ProductQuickView } from './ProductQuickView'

export function ProductGrid({ products }: { products: Product[] }) {
  const [open, setOpen] = useState<Product | null>(null)
  return (
    <>
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {products.map((p) => {
        const category = categories.find((c) => c.slug === p.category)?.name
        return (
          <li key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white">
            <ProductImage image={p.image} alt={p.name} className="aspect-square w-full p-3" />
            <div className="flex flex-1 flex-col gap-1 border-t border-navy/10 p-4">
              {category && <p className="text-xs font-semibold text-bronze">{category}</p>}
              <h3 className="text-base leading-snug sm:text-lg">{p.name}</h3>
              {p.netQuantity && <p className="text-sm text-navy/70">{p.netQuantity}</p>}
              <button type="button" onClick={() => setOpen(p)} aria-label={`View details of ${p.name}`} className="mt-auto min-h-11 cursor-pointer pt-2 text-left text-sm font-semibold hover:underline">View details</button>
              <a href={whatsappLink(productMessage(p.name, category))} target="_blank" rel="noreferrer" aria-label={`Enquire on WhatsApp about ${p.name}`} className="flex min-h-11 items-center gap-2 text-sm font-semibold text-bronze hover:underline">
                <WhatsAppIcon /> Enquire on WhatsApp
              </a>
            </div>
          </li>
        )
      })}
    </ul>
    {open && <ProductQuickView product={open} onClose={() => setOpen(null)} />}
    </>
  )
}
