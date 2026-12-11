import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Smooth-scrolls to in-page sections for links like href="#contact".
 * When the section isn't on this page (e.g. on a product page), goes to the home page at that section.
 * Placeholder links (href="#") are ignored instead of throwing like the original template.
 */
export function useSmoothAnchors(navId = 'navbar') {
  const navigate = useNavigate()

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      e.preventDefault()
      if (href.length <= 1) return
      const target = document.getElementById(href.slice(1))
      if (!target) {
        navigate('/' + href)
        return
      }
      const navHeight = document.getElementById(navId)?.offsetHeight ?? 0
      const top = href === '#home' ? 0 : target.offsetTop - navHeight
      window.scrollTo({ top, behavior: 'smooth' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navId, navigate])
}
