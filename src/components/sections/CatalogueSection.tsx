import { ArrowRight } from 'lucide-react'
import { bulkMessage, generalMessage, whatsappLink } from '../../lib/whatsapp'
import { Button } from '../common/Button'
import { Container } from '../common/Container'
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon'

const steps = ['Browse our products.', 'Tap a WhatsApp button. Your message is already typed.', 'Press Send to ask about prices and ordering.']

export function CatalogueSection() {
  return (
    <section className="pb-16">
      <Container>
        <div className="grid gap-8 rounded-3xl bg-navy p-8 text-white sm:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl">Browse Catalogue &amp; <span className="text-gold">Order on WhatsApp</span></h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to={whatsappLink(generalMessage)}><WhatsAppIcon /> Ask for Our Catalogue</Button>
              <Button to={whatsappLink(bulkMessage)} variant="outline"><WhatsAppIcon /> Wholesale Enquiry</Button>
              <Button to="/products/" variant="outline">Browse Products <ArrowRight size={17} aria-hidden /></Button>
            </div>
          </div>
          <ol className="grid gap-4">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-4"><span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-gold font-bold text-navy">{i + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
