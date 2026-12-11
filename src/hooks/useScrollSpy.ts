import { useEffect, useState } from 'react'

/** Tracks scroll position: returns whether the page is scrolled and the active section id. */
export function useScrollSpy(sectionIds: string[], navId = 'navbar') {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(sectionIds[0])

  useEffect(() => {
    const update = () => {
      const y = window.scrollY
      const navHeight = document.getElementById(navId)?.offsetHeight ?? 0
      setScrolled(y > 100)

      if (y < 100) {
        setActive(sectionIds[0])
        return
      }
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.offsetTop - navHeight - 10
        if (y >= top && y < top + el.offsetHeight) setActive(id)
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sectionIds, navId])

  return { scrolled, active }
}
