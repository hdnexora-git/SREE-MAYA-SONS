import { createBrowserRouter } from 'react-router'
import { AboutSection } from '../components/sections/AboutSection'
import { ContactSection } from '../components/sections/ContactSection'
import { QualitySection } from '../components/sections/QualitySection'
import { WholesaleSection } from '../components/sections/WholesaleSection'
import { categories } from '../data/categories'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProductsPage } from '../pages/ProductsPage'
import { App } from './App'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about-us/', element: <><AboutSection as="h1" /><QualitySection /><ContactSection /></> },
      { path: '/products/', element: <ProductsPage key="all" /> },
      ...categories.map((c) => ({ path: `/${c.slug}/`, element: <ProductsPage key={c.slug} category={c} /> })),
      { path: '/contact/', element: <><ContactSection as="h1" /><WholesaleSection /></> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
