import { useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { navItems } from './data/collections'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useSmoothAnchors } from './hooks/useSmoothAnchors'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'

const sectionIds = navItems.map((n) => n.id)

/** Shared page frame: navbar, the current route's page, footer. */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { scrolled, active } = useScrollSpy(sectionIds)
  useSmoothAnchors()

  return (
    <>
      <Navbar
        scrolled={scrolled || pathname !== '/'}
        active={pathname === '/' ? active : ''}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <Outlet />
      <Footer />
      {/* New pages open at the top (or at their #section); Back returns to where you were. */}
      <ScrollRestoration />
    </>
  )
}
