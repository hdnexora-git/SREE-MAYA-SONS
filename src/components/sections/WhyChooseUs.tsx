import { BadgeCheck, Package, Phone, Store } from 'lucide-react'
import { Container } from '../common/Container'

const features = [
  [BadgeCheck, 'Quality Product Selection', 'A range chosen for everyday cooking and business use.'],
  [Package, 'Fresh & Hygienic Packaging', 'Products packed with care.'],
  [Store, 'Wholesale & Retail Support', 'Buy for your home, store or restaurant.'],
  [Phone, 'Easy Customer Enquiries', 'Call or WhatsApp us with your questions and orders.'],
] as const

export function WhyChooseUs() {
  return (
    <section className="py-16">
      <Container className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:items-center">
        <h2 className="text-3xl sm:text-4xl">Why Choose Sree Maya &amp; Sons?</h2>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-navy/15">
          {features.map(([Icon, title, text]) => (
            <li key={title} className="text-center lg:px-5">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-gold/25 text-bronze"><Icon strokeWidth={1.6} aria-hidden /></span>
              <h3 className="mt-3 text-lg leading-snug">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-navy/75">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
