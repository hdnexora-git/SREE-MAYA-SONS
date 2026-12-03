import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { categories } from '../../data/categories'
import { productMessage, whatsappLink } from '../../lib/whatsapp'
import type { Product } from '../../types/product'
import { Button } from '../common/Button'
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon'
import { ProductImage } from './ProductImage'

export function ProductQuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const dialog = ref.current
    dialog?.showModal()
    return () => {
      dialog?.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])
  const category = categories.find((c) => c.slug === product.category)?.name
  const details = [
    ['Net quantity', product.netQuantity],
    ['Variants', product.variants?.join(', ')],
    ['Packaging', product.packaging],
  ].filter(([, value]) => value)

  return (
    <dialog
      ref={ref}
      aria-label={product.name}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl bg-white text-navy backdrop:bg-navy-deep/70"
    >
      <div className="relative grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white hover:bg-cream"><X aria-hidden /></button>
        <ProductImage image={product.image} alt={product.name} className="aspect-square w-full" />
        <div className="flex flex-col items-start justify-center gap-3">
          {category && <p className="text-sm font-semibold text-bronze">{category}</p>}
          <h2 className="text-2xl sm:text-3xl">{product.name}</h2>
          {product.description && <p className="leading-relaxed">{product.description}</p>}
          {details.map(([label, value]) => <p key={label}>{label}: <strong>{value}</strong></p>)}
          <Button to={whatsappLink(productMessage(product.name, category))} variant="bronze" className="mt-3 inline-flex"><WhatsAppIcon /> Enquire on WhatsApp</Button>
        </div>
      </div>
    </dialog>
  )
}
