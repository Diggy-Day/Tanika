import { Linkedin, Github, Instagram } from 'lucide-react'
import styles from './Footer.module.css'

const NAV_LINKS = [
  { label: 'Accueil',   href: '#hero' },
  { label: 'Services',  href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Tarifs',    href: '#tarifs' },
  { label: 'Contact',   href: '#contact' },
]

const SOCIALS = [
  { icon: Linkedin,  href: '#', label: 'LinkedIn' },     // TODO: ajouter le vrai lien LinkedIn
  { icon: Github,    href: '#', label: 'GitHub' },        // TODO: ajouter le vrai lien GitHub
  { icon: Instagram, href: '#', label: 'Instagram' },     // TODO: ajouter le vrai lien Instagram
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.separator} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <a href="#hero" className={styles.logo}>
            <span className={styles.logoT}>T</span>anika
          </a>
          <p className={styles.tagline}>
            Je construis des produits digitaux qui convertissent
          </p>
          <div className={styles.socials}>
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} className={styles.social} aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Nav */}
        <nav className={styles.nav} aria-label="Navigation rapide">
          <p className={styles.navTitle}>Navigation</p>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className={styles.navLink}>{label}</a>
          ))}
        </nav>

        {/* Contact */}
        <div className={styles.contact}>
          <p className={styles.navTitle}>Contact</p>
          <a href="mailto:contact@tanika.fr" className={styles.navLink}>
            contact@tanika.fr {/* TODO: vérifier l'email */}
          </a>
          <a href="#" className={styles.navLink}>
            linkedin.com/in/ahmed-abdou {/* TODO: mettre le vrai profil */}
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={`container ${styles.bottom}`}>
        <p>© 2025 Tanika · Ahmed Abdou — Tous droits réservés</p>
        <p>Conçu &amp; développé par <span className={styles.gradientText}>Tanika</span></p>
      </div>
    </footer>
  )
}
