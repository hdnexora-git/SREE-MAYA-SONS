import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { categories } from '../../data/categories'
import { Button } from '../common/Button'
import { Container } from '../common/Container'
import { generalMessage, whatsappLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon'
import { Brand } from './Brand'

const links = [
  { label: 'About Us', path: '/about-us/' },
  { label: 'Quality', path: '/#quality' },
  { label: 'Contact Us', path: '/contact/' },
]
const productLinks = [
  { label: 'All Products', path: '/products/' },
  ...categories.map((c) => ({ label: c.name, path: `/${c.slug}/` })),
]

export function Navbar() {
  const [menu, setMenu] = useState(false)
  const [drop, setDrop] = useState(false)
  const header = useRef<HTMLElement>(null)
  const location = useLocation()
  useEffect(() => { setMenu(false); setDrop(false) }, [location])

  useEffect(() => {
    if (!menu) return
    const closeOutside = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setMenu(false) }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [menu])

  const current = (path: string) => location.pathname === path && !location.hash
  const item = (path: string) => `border-b-2 py-2 transition-colors hover:text-bronze ${current(path) ? 'border-bronze text-bronze' : 'border-transparent'}`
  const mobile = 'flex min-h-12 items-center border-b border-navy/10'

  return (
    <header
      ref={header}
      className="sticky top-0 z-30 border-b border-navy/10 bg-white"
      onKeyDown={(e) => { if (e.key === 'Escape') { setMenu(false); setDrop(false) } }}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-8 whitespace-nowrap text-sm font-semibold xl:flex">
          <Link to="/" className={item('/')}>Home</Link>
          <div className="relative" onPointerEnter={(e) => { if (e.pointerType === 'mouse') setDrop(true) }} onMouseLeave={() => setDrop(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(false) }}>
            <button type="button" aria-expanded={drop} onClick={(e) => setDrop((e.nativeEvent as PointerEvent).pointerType === 'mouse' || !drop)} className="flex cursor-pointer items-center gap-1 py-2 hover:text-bronze">
              Products <ChevronDown size={15} aria-hidden />
            </button>
            {drop && (
              <ul className="absolute left-0 top-full w-48 rounded-xl border border-navy/10 bg-white p-2 shadow-lg">
                {productLinks.map((l) => <li key={l.path}><Link to={l.path} className="block rounded-lg px-3 py-2.5 hover:bg-cream">{l.label}</Link></li>)}
              </ul>
            )}
          </div>
          {links.map((l) => <Link key={l.path} to={l.path} className={item(l.path)}>{l.label}</Link>)}
        </nav>
        <div className="flex items-center sm:gap-2">
          <Link to="/products/" state={{ search: true }} aria-label="Search products" className="grid size-11 place-items-center hover:text-bronze"><Search size={21} aria-hidden /></Link>
          <Button to={whatsappLink(generalMessage)} variant="bronze" className="hidden whitespace-nowrap md:inline-flex"><WhatsAppIcon /> Order on WhatsApp</Button>
          <button type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)} className="grid size-11 cursor-pointer place-items-center xl:hidden">
            {menu ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </Container>
      {menu && (
        <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-navy/10 bg-white font-semibold shadow-lg xl:hidden">
          <Container className="py-3">
            <Link to="/" className={mobile}>Home</Link>
            {productLinks.map((l, i) => <Link key={l.path} to={l.path} className={`${mobile} ${i ? 'pl-5 font-normal' : ''}`}>{l.label}</Link>)}
            {links.map((l) => <Link key={l.path} to={l.path} className={mobile}>{l.label}</Link>)}
          </Container>
        </nav>
      )}
    </header>
  )
}
