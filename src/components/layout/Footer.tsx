interface FooterLink {
  label: string
  /** Leave out until the page exists; the entry then shows as plain text, not a dead link. */
  href?: string
}

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', href: '#collections' },
      { label: 'Shirts', href: '#collections' },
      { label: 'Accessories', href: '#collections' },
      { label: 'Sale' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', href: '#contact' },
      { label: 'Size Guide' },
      { label: 'Shipping Info' },
      { label: 'Returns' },
      { label: 'FAQ' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#featured' },
      { label: 'Careers' },
      { label: 'Press' },
      { label: 'Sustainability' },
      { label: 'Terms' },
    ],
  },
]

/** Fill in each url to show the icon; entries with an empty url are hidden. */
const socials = [
  { short: 'f', name: 'Facebook', url: '' },
  { short: 't', name: 'TikTok', url: '' },
  { short: 'i', name: 'Instagram', url: '' },
  { short: 'p', name: 'Pinterest', url: '' },
]

export function Footer() {
  const liveSocials = socials.filter((s) => s.url)

  return (
    <footer>
      <div className="footer-content">
        <div className="footer-brand">
          <h3>Holy Decay</h3>
          <p>
            Redefining fashion with bold designs, sustainable practices, and uncompromising quality.
            Join us in creating the future of style.
          </p>
          {liveSocials.length > 0 && (
            <div className="social-links">
              {liveSocials.map((s) => (
                <a
                  href={s.url}
                  className="social-link"
                  key={s.name}
                  aria-label={s.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.short}
                </a>
              ))}
            </div>
          )}
        </div>
        {columns.map((col) => (
          <div className="footer-column" key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href ? <a href={l.href}>{l.label}</a> : <span className="link-pending">{l.label}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>
          &copy; 2027 Holy Decay. All rights reserved. | Designed by{' '}
          <a href="https://templatemo.com" target="_blank" rel="nofollow noreferrer" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
            TemplateMo
          </a>
        </p>
        <div className="payment-methods">
          {['VISA', 'MC', 'AMEX', 'PAY'].map((p) => (
            <div className="payment-icon" key={p}>{p}</div>
          ))}
        </div>
      </div>
    </footer>
  )
}
