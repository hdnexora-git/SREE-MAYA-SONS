import { MapPin, Package, Phone, ShieldCheck, Store, Users } from 'lucide-react'
import { business, phoneLink } from '../../data/business'
import { Container } from '../common/Container'

const items = [
  [Store, 'Wholesale & Retail', 'hidden lg:flex'],
  [ShieldCheck, 'Quality Products', 'hidden lg:flex'],
  [Package, 'Hygienic Packaging', 'hidden xl:flex'],
  [Users, 'Bulk Orders', 'hidden md:flex'],
] as const

export function TopBar() {
  return (
    <div className="bg-navy-deep text-xs text-white">
      <Container className="flex min-h-11 items-center gap-6">
        <span className="flex items-center gap-2"><MapPin size={15} className="text-gold" aria-hidden /><span>{business.city}<span className="hidden sm:inline">, {business.state}</span></span></span>
        {items.map(([Icon, label, cls]) => (
          <span key={label} className={`${cls} items-center gap-2`}><Icon size={15} className="text-gold" aria-hidden />{label}</span>
        ))}
        <a href={phoneLink} className="ml-auto flex min-h-11 items-center gap-2 font-semibold hover:text-gold"><Phone size={15} aria-hidden />{business.phone}</a>
      </Container>
    </div>
  )
}
