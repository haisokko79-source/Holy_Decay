import { useEffect } from 'react'

/**
 * Smooth-scrolls to in-page sections for links like href="#contact".
 * Placeholder links (href="#") are ignored instead of throwing like the original template.
 */
export function useSmoothAnchors(navId = 'navbar') {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      e.preventDefault()
      if (href.length <= 1) return
      const target = document.getElementById(href.slice(1))
      if (!target) return
      const navHeight = document.getElementById(navId)?.offsetHeight ?? 0
      const top = href === '#home' ? 0 : target.offsetTop - navHeight
      window.scrollTo({ top, behavior: 'smooth' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navId])
}
