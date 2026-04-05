import { Globe, Smartphone, Zap, Check } from 'lucide-react'
import styles from './Services.module.css'

const SERVICES = [
  {
    icon: Globe,
    title: 'Sites Internet',
    description:
      'Des sites vitrines, e-commerce et landing pages qui reflètent votre image et convertissent vos visiteurs en clients.',
    deliverables: [
      'Design sur-mesure responsive',
      'SEO optimisé dès le départ',
      'Performance et vitesse maximales',
    ],
    accent: '#ff8c42',
    gradientFrom: 'rgba(255,140,66,0.15)',
    gradientTo: 'rgba(255,140,66,0.03)',
    aosDelay: 0,
  },
  {
    icon: Smartphone,
    title: 'Applications Web & Mobile',
    description:
      "Des applications modernes et intuitives qui automatisent vos processus et offrent une expérience utilisateur irréprochable.",
    deliverables: [
      'Interface React / React Native',
      'Backend robuste & API REST',
      'Authentification & paiements',
    ],
    accent: '#e8405a',
    gradientFrom: 'rgba(232,64,90,0.15)',
    gradientTo: 'rgba(232,64,90,0.03)',
    aosDelay: 100,
  },
  {
    icon: Zap,
    title: 'Automatisation & IA',
    description:
      'Éliminez les tâches répétitives grâce à des workflows intelligents connectés à vos outils et enrichis par l\'IA.',
    deliverables: [
      'Workflows Make / n8n / Zapier',
      'Intégrations IA (OpenAI, Claude)',
      'Reporting & alertes automatiques',
    ],
    accent: '#9c27b0',
    gradientFrom: 'rgba(156,39,176,0.15)',
    gradientTo: 'rgba(156,39,176,0.03)',
    aosDelay: 200,
  },
]

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-heading" data-aos="fade-up">
          <h2>Ce que je <span className="gradient-text">construis</span> pour vous</h2>
          <p>Trois expertises complémentaires pour couvrir tous vos besoins digitaux.</p>
        </div>

        <div className={styles.grid}>
          {SERVICES.map(({ icon: Icon, title, description, deliverables, accent, gradientFrom, gradientTo, aosDelay }) => (
            <div
              key={title}
              className={styles.card}
              data-aos="fade-up"
              data-aos-delay={aosDelay}
            >
              <div
                className={styles.cardInner}
                style={{ background: `linear-gradient(160deg, ${gradientFrom}, ${gradientTo})` }}
              >
                <div className={styles.iconWrapper} style={{ background: `rgba(${hexToRgb(accent)}, 0.15)`, border: `1px solid rgba(${hexToRgb(accent)}, 0.3)` }}>
                  <Icon size={28} color={accent} strokeWidth={1.5} />
                </div>

                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{description}</p>

                <ul className={styles.deliverables}>
                  {deliverables.map((item) => (
                    <li key={item} className={styles.deliverable}>
                      <span className={styles.check} style={{ color: accent }}>
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className={styles.accentLine} style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r}, ${g}, ${b}`
}
