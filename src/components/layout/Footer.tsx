const columns = [
  { title: 'Shop', links: ['New Arrivals', 'Women', 'Men', 'Accessories', 'Sale'] },
  { title: 'Support', links: ['Contact Us', 'Size Guide', 'Shipping Info', 'Returns', 'FAQ'] },
  { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Sustainability', 'Terms'] },
]

export function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-brand">
          <h3>Holy Decay</h3>
          <p>
            Redefining fashion with bold designs, sustainable practices, and uncompromising quality.
            Join us in creating the future of style.
          </p>
          <div className="social-links">
            {['f', 't', 'i', 'p'].map((s) => (
              <a href="#" className="social-link" key={s}>{s}</a>
            ))}
          </div>
        </div>
        {columns.map((col) => (
          <div className="footer-column" key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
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
