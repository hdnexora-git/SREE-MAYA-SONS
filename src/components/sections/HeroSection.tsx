import { ArrowRight, BadgeCheck, Package, Store, Truck } from 'lucide-react'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

const points = [[BadgeCheck, 'Quality Products'], [Package, 'Hygienic Packaging'], [Store, 'Wholesale & Retail'], [Truck, 'Bulk Orders']] as const

export function HeroSection() {
  return (
    <section className="bg-navy text-white">
      <Container className="py-14 text-center lg:py-20">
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
