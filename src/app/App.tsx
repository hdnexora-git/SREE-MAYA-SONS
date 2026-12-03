import { Outlet, ScrollRestoration } from 'react-router'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { FloatingWhatsApp } from '../components/whatsapp/FloatingWhatsApp'
import { TopBar } from '../components/layout/TopBar'

export function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <FloatingWhatsApp />
      <ScrollRestoration />
    </>
  )
}
