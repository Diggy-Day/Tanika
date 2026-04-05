import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { projects } from '../../data/projects'
import styles from './Portfolio.module.css'

const FILTERS = [
  { key: 'all',            label: 'Tous' },
  { key: 'sites',          label: 'Sites' },
  { key: 'apps',           label: 'Apps' },
  { key: 'automatisation', label: 'Automatisation' },
]

export default function Portfolio() {
  const [active, setActive] = useState('all')

  const visible = active === 'all'
    ? projects
    : projects.filter((p) => p.category === active)

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="section-heading" data-aos="fade-up">
          <h2>Projets <span className="gradient-text">réalisés</span></h2>
          <p>Une sélection de réalisations récentes — sites, applications et automatisations.</p>
        </div>

        {/* Filters */}
        <div className={styles.filters} data-aos="fade-up" data-aos-delay="100">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              className={`${styles.filterBtn} ${active === key ? styles.filterActive : ''}`}
              onClick={() => setActive(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, delay }) {
  return (
    <div
      className={styles.card}
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      {/* Visual placeholder */}
      <div
        className={styles.visual}
        style={{
          background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
        }}
      >
        <span className={styles.projectNameOverlay}>{project.name}</span>

        {/* Hover overlay */}
        <div className={styles.overlay}>
          <a href="#" className={styles.viewBtn} aria-label={`Voir ${project.name}`}>
            <ExternalLink size={16} />
            Voir le projet
          </a>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.topRow}>
          <span
            className={styles.categoryTag}
            style={{
              color: project.accentColor,
              background: `rgba(${hexToRgb(project.accentColor)}, 0.12)`,
              border: `1px solid rgba(${hexToRgb(project.accentColor)}, 0.25)`,
            }}
          >
            {project.categoryLabel}
          </span>
        </div>
        <h3 className={styles.projectName}>{project.name}</h3>
        <p className={styles.projectDesc}>{project.description}</p>
        <div className={styles.stack}>
          {project.stack.map((tech) => (
            <span key={tech} className={styles.pill}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r}, ${g}, ${b}`
}
