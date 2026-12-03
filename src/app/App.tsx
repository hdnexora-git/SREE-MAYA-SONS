import { useLayoutEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { FloatingWhatsApp } from '../components/whatsapp/FloatingWhatsApp'
import { Seo } from '../seo/Seo'
import { TopBar } from '../components/layout/TopBar'

/** Smooth scrolling within a page. A new page opens at the top straight away. */
function ScrollMode() {
  const { pathname, key } = useLocation()
  const previous = useRef(pathname)
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('smooth', previous.current === pathname)
    // Reading the style makes the browser apply the change before the page scrolls.
    void getComputedStyle(document.documentElement).scrollBehavior
    previous.current = pathname
  }, [pathname, key])
  return null
}

export function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <FloatingWhatsApp />
      <Seo />
      <ScrollMode />
      <ScrollRestoration />
    </>
  )
}
