import { navItems } from '../../data/collections'

interface Props {
  scrolled: boolean
  active: string
  menuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
}

export function Navbar({ scrolled, active, menuOpen, onToggleMenu, onCloseMenu }: Props) {
  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div className="nav-container">
          <a href="#home" className="logo-link">
            <img src="/images/logo.png" alt="Holy Decay" className="logo-svg" />
            <span className="logo-text">Holy Decay</span>
          </a>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={`nav-link${active === item.id ? ' active' : ''}`}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="nav-cta">Get In Touch</a>
            </li>
          </ul>
          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' active' : ''}`}
            id="menuToggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-nav${menuOpen ? ' active' : ''}`} id="mobileNav">
        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={onCloseMenu}>{item.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
