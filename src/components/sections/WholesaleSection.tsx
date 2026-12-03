import { bulkMessage, whatsappLink } from '../../lib/whatsapp'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon'

export function WholesaleSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-navy p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl">Looking for <span className="text-gold">Wholesale &amp; Bulk Orders?</span></h2>
            <p className="mt-4 leading-relaxed text-white/85">Whether you're purchasing for your store, supermarket, hotel, restaurant or business, connect with Sree Maya &amp; Sons for product enquiries and bulk ordering assistance.</p>
          </div>
          <Button to={whatsappLink(bulkMessage)} variant="white" className="inline-flex shrink-0"><WhatsAppIcon /> Ask About Bulk Orders</Button>
        </div>
      </Container>
    </section>
  )
}
