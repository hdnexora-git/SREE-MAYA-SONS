import { ArrowRight, BadgeCheck, Package, Store, Truck } from 'lucide-react'
import { ProductImage } from '../catalogue/ProductImage'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

const points = [[BadgeCheck, 'Quality Products'], [Package, 'Hygienic Packaging'], [Store, 'Wholesale & Retail'], [Truck, 'Bulk Orders']] as const
const photos = [
  ['gods-own-walnuts', "God's Own walnuts box"],
  ['siddhi-saffron', 'Siddhi saffron box and jars'],
  ['everest-chicken-masala', 'Everest Chicken Masala box'],
  ['eagle-brand-corn-starch', 'Eagle Brand corn starch pack'],
]

export function HeroSection() {
  return (
    <section className="bg-navy text-white">
      <Container className="grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-16">
        <div>
          <p className="font-semibold text-gold">Wholesale &amp; Retail in Coimbatore</p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl xl:text-6xl">Premium Dry Fruits, Spices, Sauces &amp; Corn Flour</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">Discover a selection of food essentials from Sree Maya &amp; Sons. Explore our product collection and connect with us for convenient wholesale and retail enquiries.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/products/">Explore Our Products <ArrowRight size={17} aria-hidden /></Button>
            <Button to="/contact/" variant="outline">Contact Us</Button>
          </div>
          <ul className="mt-10 grid max-w-xl grid-cols-2 gap-5 text-sm sm:grid-cols-4">
            {points.map(([Icon, label]) => <li key={label} className="flex items-center gap-3 sm:flex-col sm:text-center"><Icon className="shrink-0 text-gold" strokeWidth={1.5} size={30} aria-hidden />{label}</li>)}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {photos.map(([image, alt]) => (
            <div key={image} className="rounded-2xl bg-white p-3 sm:p-4"><ProductImage image={image} alt={alt} eager className="aspect-square w-full" /></div>
          ))}
        </div>
      </Container>
    </section>
  )
}
