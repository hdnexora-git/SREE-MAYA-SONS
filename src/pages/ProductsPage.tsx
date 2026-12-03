import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ProductGrid } from '../components/catalogue/ProductGrid'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { phoneLink } from '../data/business'
import { categories } from '../data/categories'
import { products } from '../data/products'
import type { Category } from '../types/category'
import type { Product } from '../types/product'

const field = 'min-h-12 w-full rounded-full border border-navy/40 bg-white px-5'

/** Shows every product, or only one category when it is given. */
export function ProductsPage({ category }: { category?: Category }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState('')
  const searchBox = useRef<HTMLInputElement>(null)
  const location = useLocation()
  useEffect(() => { if (location.state?.search) searchBox.current?.focus({ preventScroll: true }) }, [location])
  const text = query.trim().toLowerCase()
  const matches = (p: Product) => `${p.name} ${categories.find((c) => c.slug === p.category)?.name ?? ''}`.toLowerCase().includes(text)
  const inCategory = products.filter((p) => !category || p.category === category.slug)
  const shown = inCategory.filter((p) => (!filter || p.category === filter) && matches(p))
  if (sort) shown.sort((a, b) => a.name.localeCompare(b.name) * (sort === 'az' ? 1 : -1))
  const clear = () => { setQuery(''); setFilter(''); setSort('') }

  return (
    <section className="min-h-[60vh] bg-cream py-14">
      <Container>
        {category && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="inline-flex min-h-11 items-center hover:underline">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link to="/products/" className="inline-flex min-h-11 items-center hover:underline">Products</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-bronze">{category.name}</li>
            </ol>
          </nav>
        )}
        <SectionHeading as="h1">{category?.name ?? 'Our Products'}</SectionHeading>
        {category && <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-navy/75">{category.intro}</p>}
        {inCategory.length > 0 && (
          <div className="mx-auto mt-8 flex max-w-4xl flex-col gap-3 md:flex-row">
            <input ref={searchBox} type="search" aria-label="Search products" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} className={field} />
            {!category && (
              <select aria-label="Category" value={filter} onChange={(e) => setFilter(e.target.value)} className={field}>
                <option value="">All categories</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            )}
            <select aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)} className={field}>
              <option value="">Default order</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
            {(query || filter || sort) && <button type="button" onClick={clear} className="min-h-12 shrink-0 cursor-pointer px-3 font-semibold text-bronze hover:underline">Clear filters</button>}
          </div>
        )}
        <h2 className="sr-only">Product list</h2>
        {inCategory.length > 0 && <p aria-live="polite" className="mt-6 text-sm text-navy/75">{shown.length} {shown.length === 1 ? 'product' : 'products'}</p>}
        <div className="mt-4">
          {shown.length > 0 ? <ProductGrid products={shown} /> : (
            <div className="text-center">
              <p className="mb-5">{text ? 'No products match your search.' : 'No products are listed here yet. Please call us to ask.'}</p>
              <Button to={phoneLink} variant="bronze">Call to Enquire</Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
