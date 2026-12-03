import { MapPin, Phone } from 'lucide-react'
import { business, mapsLink, phoneLink } from '../../data/business'
import { generalMessage, whatsappLink } from '../../lib/whatsapp'
import { Button } from '../common/Button'
import { Container } from '../common/Container'

import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon'

export function ContactSection({ as: Tag = 'h2' }: { as?: 'h1' | 'h2' }) {
  return (
    <section className="bg-navy py-16 text-white">
      <Container className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <Tag className="text-3xl sm:text-4xl">Contact {business.name}</Tag>
          <address className="mt-5 text-lg leading-relaxed not-italic text-white/85">{business.street},<br />{business.city} – {business.postalCode},<br />{business.state}, {business.country}</address>
          <p className="mt-3 text-lg">Phone: <a href={phoneLink} className="inline-flex min-h-11 items-center font-semibold text-gold hover:underline">{business.phone}</a></p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button to={phoneLink}><Phone size={17} aria-hidden /> Call to Enquire</Button>
          <Button to={whatsappLink(generalMessage)} variant="white"><WhatsAppIcon /> WhatsApp Us</Button>
          <Button to={mapsLink} variant="outline"><MapPin size={17} aria-hidden /> Open in Google Maps</Button>
        </div>
      </Container>
    </section>
  )
}
