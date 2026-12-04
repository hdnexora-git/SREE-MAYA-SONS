import { ArrowRight, BadgeCheck, Package, Store, Truck } from 'lucide-react'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

const points = [[BadgeCheck, 'Quality Products'], [Package, 'Hygienic Packaging'], [Store, 'Wholesale & Retail'], [Truck, 'Bulk Orders']] as const

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <img
        src="/images/hero/hero-background-1056.webp"
        srcSet="/images/hero/hero-background-640.webp 640w, /images/hero/hero-background-1056.webp 1056w"
        sizes="100vw"
        width={1056}
        height={503}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-center"
      />
      {/* Darkens the photo on small screens, where the text sits over the food. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/60 lg:bg-navy/20" />
      <Container className="py-16 text-center [text-shadow:0_1px_10px_rgb(3_26_49/0.9)] lg:py-24 [&_a]:[text-shadow:none]">
        <div className="mx-auto max-w-3xl">
          <p className="font-semibold text-gold">Wholesale &amp; Retail in Coimbatore</p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl xl:text-6xl">Premium Dry Fruits, Spices, Sauces &amp; Corn Flour</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">Discover a selection of food essentials from Sree Maya &amp; Sons. Explore our product collection and connect with us for convenient wholesale and retail enquiries.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/products/">Explore Our Products <ArrowRight size={17} aria-hidden /></Button>
            <Button to="/contact/" variant="outline">Contact Us</Button>
          </div>
          <ul className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-5 text-left text-sm sm:grid-cols-4 sm:text-center">
            {points.map(([Icon, label]) => <li key={label} className="flex items-center gap-3 sm:flex-col sm:text-center"><Icon className="shrink-0 text-gold" strokeWidth={1.5} size={30} aria-hidden />{label}</li>)}
          </ul>
        </div>
      </Container>
    </section>
  )
}
