import { useState } from 'react'
import { navItems } from './data/collections'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useSmoothAnchors } from './hooks/useSmoothAnchors'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/home/Hero'
import { Collections } from './components/home/Collections'
import { Featured } from './components/home/Featured'
import { Contact } from './components/home/Contact'

const sectionIds = navItems.map((n) => n.id)

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrolled, active } = useScrollSpy(sectionIds)
  useSmoothAnchors()

  return (
    <>
      <Navbar
        scrolled={scrolled}
        active={active}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <Hero />
      <Collections />
      <Featured />
      <Contact />
      <Footer />
    </>
  )
}
