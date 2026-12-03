import { ProductImage } from '../catalogue/ProductImage'
import { Container } from '../common/Container'

export function AboutSection({ as: Tag = 'h2' }: { as?: 'h1' | 'h2' }) {
  return (
    <section className="py-16">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div className="rounded-3xl border border-navy/10 bg-white p-6"><ProductImage image="eagle-brand-corn-starch" alt="Eagle Brand corn starch pack by Sree Maya & Sons" className="mx-auto w-full max-w-sm" /></div>
        <div>
          <Tag className="text-3xl sm:text-4xl">About Sree Maya &amp; Sons</Tag>
          <p className="mt-5 text-lg leading-relaxed text-navy/85">At Sree Maya &amp; Sons, we bring together a selection of dry fruits, spices, sauces and corn flour for everyday customers and businesses. Serving both wholesale and retail requirements, we aim to make product enquiries and ordering simple, convenient and accessible.</p>
        </div>
      </Container>
    </section>
  )
}
