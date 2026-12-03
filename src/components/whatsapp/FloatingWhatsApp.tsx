import { generalMessage, whatsappLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

export function FloatingWhatsApp() {
  return (
    <a href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer" aria-label="Message us on WhatsApp" className="fixed bottom-4 right-4 z-20 grid size-14 place-items-center rounded-full bg-[#128c4b] text-white shadow-lg transition-transform hover:scale-105 sm:bottom-6 sm:right-6">
      <WhatsAppIcon size={30} />
    </a>
  )
}
