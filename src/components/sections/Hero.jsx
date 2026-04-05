import { ArrowRight, ChevronRight } from 'lucide-react'
import Badge from '../ui/Badge'
import Orb from '../ui/Orb'
import styles from './Hero.module.css'

const STATS = [
  { value: '12+', label: 'Projets livrés' },
  { value: '100%', label: 'Clients satisfaits' },
  { value: '3 ans', label: "d'expérience" },
]

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        {/* Colonne gauche */}
        <div className={styles.left}>
          <Badge animated>
            ✦ Product Builder &amp; Automatisation IA
          </Badge>

          <h1 className={styles.title}>
            Je construis des{' '}
            <span className="gradient-text">produits digitaux</span>{' '}
            qui convertissent
          </h1>

          <p className={styles.subtitle}>
            Ahmed Abdou, fondateur de Tanika. J'accompagne les TPE, startups et
            indépendants dans la création de sites, d'applications et
            l'automatisation de leurs processus grâce à l'IA.
          </p>

          <div className={styles.ctas}>
            <a href="#portfolio" className="btn btn-primary">
              Voir mes projets
            </a>
            <a href="#contact" className="btn btn-ghost">
              Parlons de votre projet <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Colonne droite */}
        <div className={styles.right}>
          <div className={styles.orbWrapper}>
            <Orb size={400} style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />

            {/* Carte stats glassmorphism */}
            <div className={`glass-card ${styles.statsCard}`}>
              <p className={styles.statsTitle}>
                <span className={styles.dot} /> Disponible pour de nouveaux projets
              </p>
              <div className={styles.statsGrid}>
                {STATS.map(({ value, label }) => (
                  <div key={label} className={styles.stat}>
                    <span className={`${styles.statValue} gradient-text`}>{value}</span>
                    <span className={styles.statLabel}>{label}</span>
                  </div>
                ))}
              </div>
              <a href="#contact" className={styles.cardCta}>
                Démarrer un projet <ChevronRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
      </div>
    </section>
  )
}
