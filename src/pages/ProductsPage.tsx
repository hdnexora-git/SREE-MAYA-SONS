import { useState } from 'react'
import { ProductGrid } from '../components/catalogue/ProductGrid'
import { Button } from '../components/common/Button'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { phoneLink } from '../data/business'
import { categories } from '../data/categories'
import { products } from '../data/products'
import type { Category } from '../types/category'

const field = 'min-h-12 w-full rounded-full border border-navy/40 bg-white px-5'

/** Shows every product, or only one category when it is given. */
export function ProductsPage({ category }: { category?: Category }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState('')
  const inCategory = products.filter((p) => !category || p.category === category.slug)
  const shown = inCategory.filter((p) => (!filter || p.category === filter) && p.name.toLowerCase().includes(query.trim().toLowerCase()))
  if (sort) shown.sort((a, b) => a.name.localeCompare(b.name) * (sort === 'az' ? 1 : -1))
  const clear = () => { setQuery(''); setFilter(''); setSort('') }

  return (
    <section className="min-h-[60vh] bg-cream py-14">
      <Container>
        <SectionHeading as="h1">{category?.name ?? 'Our Products'}</SectionHeading>
        {category && <p className="mt-3 text-center text-navy/75">{category.description}</p>}
        {inCategory.length > 0 && (
          <div className="mx-auto mt-8 flex max-w-4xl flex-col gap-3 md:flex-row">
            <input type="search" aria-label="Search products" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} className={field} />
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
              <p className="mb-5">{query ? 'No products match your search.' : 'No products are listed here yet. Please call us to ask.'}</p>
              <Button to={phoneLink} variant="bronze">Call to Enquire</Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
