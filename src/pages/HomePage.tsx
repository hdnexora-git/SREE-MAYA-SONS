import { ProductGrid } from '../components/catalogue/ProductGrid'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { AboutSection } from '../components/sections/AboutSection'
import { CatalogueSection } from '../components/sections/CatalogueSection'
import { CategorySection } from '../components/sections/CategorySection'
import { ContactSection } from '../components/sections/ContactSection'
import { HeroSection } from '../components/sections/HeroSection'
import { QualitySection } from '../components/sections/QualitySection'
import { WholesaleSection } from '../components/sections/WholesaleSection'
import { WhyChooseUs } from '../components/sections/WhyChooseUs'
import { products } from '../data/products'

// Homepage order: dry fruits, spices, sauces, crushes, rice, then Eagle Brand.
const featured = ['gods-own-walnuts', 'siddhi-saffron', 'everest-chicken-masala', 'knorr-aromat-seasoning-powder', 'chings-dark-soy-sauce', 'malas-black-currant-crush', 'india-gate-classic-basmati-rice', 'eagle-brand-corn-starch']
  .map((slug) => products.find((p) => p.slug === slug)!)
  // On the homepage, the Everest card shows the client's photo of the Everest spice range.
  .map((p) => (p.slug === 'everest-chicken-masala' ? { ...p, image: 'everest-spices-range' } : p))

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <WholesaleSection />
      <section className="bg-cream py-16">
        <Container>
          <SectionHeading>Our Products &amp; Brands</SectionHeading>
          <div className="mt-10"><ProductGrid products={featured} /></div>
          <div className="mt-8 text-center"><Button to="/products/" variant="bronze">View All Products</Button></div>
        </Container>
      </section>
      <WhyChooseUs />
      <CatalogueSection />
      <AboutSection />
      <QualitySection />
      <ContactSection />
    </>
  )
}
