import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollNavbar } from '../../hooks/useScrollNavbar'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Accueil',   href: '#hero' },
  { label: 'Services',  href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Tarifs',    href: '#tarifs' },
  { label: 'Contact',   href: '#contact' },
]

export default function Navbar() {
  const scrolled = useScrollNavbar(50)
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a href="#hero" className={styles.logo} onClick={close}>
          <span className={styles.logoT}>T</span>anika
        </a>

        {/* Nav desktop */}
        <nav className={styles.nav} aria-label="Navigation principale">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className={styles.link}>
              {label}
            </a>
          ))}
        </nav>

        {/* CTA desktop */}
        <a href="#contact" className={`btn btn-primary ${styles.cta}`}>
          Parlons de votre projet
        </a>

        {/* Hamburger mobile */}
        <button
          className={styles.hamburger}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu mobile */}
      <div className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={href} href={href} className={styles.mobileLink} onClick={close}>
            {label}
          </a>
        ))}
        <a href="#contact" className={`btn btn-primary ${styles.mobileCta}`} onClick={close}>
          Parlons de votre projet
        </a>
      </div>
    </header>
  )
}
