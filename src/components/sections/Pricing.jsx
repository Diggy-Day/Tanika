import { Check, Star } from 'lucide-react'
import { pricingPlans } from '../../data/pricing'
import styles from './Pricing.module.css'

export default function Pricing() {
  return (
    <section id="tarifs" className="section">
      <div className="container">
        <div className="section-heading" data-aos="fade-up">
          <h2>Des formules <span className="gradient-text">claires</span>, sans surprise</h2>
          <p>Choisissez la formule adaptée à votre projet. Pas de frais cachés.</p>
        </div>

        <div className={styles.grid}>
          {pricingPlans.map((plan, i) => (
            <div
              key={plan.id}
              className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>
                  <Star size={12} fill="currentColor" />
                  Populaire
                </div>
              )}

              <div className={styles.cardTop}>
                <p className={styles.planName}>{plan.name}</p>
                <p className={styles.planSubtitle}>{plan.subtitle}</p>
              </div>

              <div className={styles.priceBlock}>
                {plan.priceLabel && (
                  <span className={styles.priceLabel}>{plan.priceLabel}</span>
                )}
                <span
                  className={styles.price}
                  style={{ color: plan.popular ? '#ff8c42' : '#ffffff' }}
                >
                  {plan.price}
                </span>
              </div>

              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <span className={styles.checkIcon} style={{ color: plan.accentColor }}>
                      <Check size={15} strokeWidth={2.5} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`${styles.cta} ${plan.popular ? styles.ctaPopular : ''}`}
              >
                {plan.cta}
              </a>

              {plan.popular && <div className={styles.glowBorder} />}
            </div>
          ))}
        </div>

        <p className={styles.note} data-aos="fade-up" data-aos-delay="300">
          Tous les projets commencent par un échange gratuit. Aucun engagement.
        </p>
      </div>
    </section>
  )
}
