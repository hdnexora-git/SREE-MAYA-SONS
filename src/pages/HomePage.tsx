import { ProductGrid } from '../components/catalogue/ProductGrid'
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

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <WholesaleSection />
      <section className="bg-cream py-16">
        <Container>
          <SectionHeading>Our Products</SectionHeading>
          <div className="mt-10"><ProductGrid products={products} /></div>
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
