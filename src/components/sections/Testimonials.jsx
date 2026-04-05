import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  const t = testimonials[current]

  return (
    <section id="temoignages" className="section">
      <div className="container">
        <div className="section-heading" data-aos="fade-up">
          <h2>Ils m'ont fait <span className="gradient-text">confiance</span></h2>
          <p>Ce que disent ceux qui ont choisi Tanika pour leur projet digital.</p>
        </div>

        <div className={styles.carousel} data-aos="fade-up" data-aos-delay="100">
          {/* Card */}
          <div className={styles.card} key={current}>
            <Quote size={32} className={styles.quoteIcon} />

            <blockquote className={styles.quote}>
              "{t.quote}"
            </blockquote>

            <div className={styles.author}>
              <div
                className={styles.avatar}
                style={{
                  background: `linear-gradient(135deg, ${t.accentColor}, ${t.accentColor}88)`,
                }}
              >
                {t.initials}
              </div>
              <div className={styles.authorInfo}>
                <p className={styles.name}>{t.name}</p>
                <p className={styles.title}>
                  {t.title} — <span>{t.company}</span>
                </p>
                <span
                  className={styles.categoryBadge}
                  style={{ color: t.accentColor, background: `${t.accentColor}18`, border: `1px solid ${t.accentColor}33` }}
                >
                  {t.category}
                </span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <button className={styles.arrow} onClick={prev} aria-label="Précédent">
              <ChevronLeft size={20} />
            </button>

            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Témoignage ${i + 1}`}
                />
              ))}
            </div>

            <button className={styles.arrow} onClick={next} aria-label="Suivant">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
