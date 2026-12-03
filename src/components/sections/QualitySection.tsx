import { BadgeCheck, Package, Store, Users } from 'lucide-react'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

const points = [
  [BadgeCheck, 'Product selection', 'Carefully selected food products.'],
  [Package, 'Packaging', 'Neat and hygienic packs.'],
  [Users, 'Customer convenience', 'A simple way to ask and order.'],
  [Store, 'Wholesale and retail', 'Service for small and large orders.'],
] as const

export function QualitySection() {
  return (
    <section id="quality" className="bg-cream py-16">
      <Container>
        <SectionHeading>Our Focus on Quality</SectionHeading>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(([Icon, title, text]) => (
            <li key={title} className="rounded-2xl bg-white p-6">
              <Icon className="text-bronze" strokeWidth={1.6} size={30} aria-hidden />
              <h3 className="mt-3 text-lg">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-navy/75">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
