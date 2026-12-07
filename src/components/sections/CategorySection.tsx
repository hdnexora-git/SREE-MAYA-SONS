import { ArrowRight, ImageOff } from 'lucide-react'
import { Link } from 'react-router'
import { categories } from '../../data/categories'
import { ProductImage } from '../catalogue/ProductImage'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

export function CategorySection() {
  return (
    <section className="bg-cream py-16">
      <Container>
        <SectionHeading>Explore Our Product Collection</SectionHeading>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link to={`/${c.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-navy text-white transition-shadow hover:shadow-xl">
                <div className="grid aspect-[4/3] place-items-center overflow-hidden bg-white">
                  {c.image
                    ? <ProductImage image={c.image} alt="" className="aspect-[4/3] w-full p-3 transition-transform duration-300 group-hover:scale-105" />
                    : <span className="flex flex-col items-center gap-2 text-sm text-navy/70"><ImageOff strokeWidth={1.5} aria-hidden />Photo coming soon</span>}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl">{c.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">{c.description}</p>
                  <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-gold">Explore Products <ArrowRight size={16} aria-hidden /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
