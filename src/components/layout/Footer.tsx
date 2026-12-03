import { Link } from 'react-router'
import { business, phoneLink } from '../../data/business'
import { categories } from '../../data/categories'
import { Container } from '../common/Container'
import { Brand } from './Brand'

const pages = [['Home', '/'], ['About Us', '/about-us/'], ['Products', '/products/'], ['Contact Us', '/contact/']]
const link = 'inline-flex min-h-9 items-center text-white/80 hover:text-gold'

export function Footer() {
  return (
    <footer className="bg-navy-deep text-sm text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Brand />
          <p className="mt-4 max-w-xs leading-relaxed text-white/80">Dry fruits, spices, sauces and corn flour for homes and businesses.</p>
        </div>
        <div>
          <h2 className="mb-2 text-lg text-gold">Pages</h2>
          <ul>{pages.map(([label, path]) => <li key={path}><Link to={path} className={link}>{label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-2 text-lg text-gold">Products</h2>
          <ul>{categories.map((c) => <li key={c.slug}><Link to={`/${c.slug}/`} className={link}>{c.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-2 text-lg text-gold">Contact</h2>
          <address className="leading-relaxed not-italic text-white/80">{business.street},<br />{business.city} – {business.postalCode},<br />{business.state}, {business.country}</address>
          <a href={phoneLink} className={`${link} mt-2`}>{business.phone}</a>
        </div>
      </Container>
      <Container className="border-t border-white/15 py-5 text-white/70">© 2026 Sree Maya &amp; Sons. All Rights Reserved.</Container>
    </footer>
  )
}
