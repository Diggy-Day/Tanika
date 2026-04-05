import { useState } from 'react'
import { Mail, Linkedin, Send, CheckCircle } from 'lucide-react'
import styles from './Contact.module.css'

const INITIAL = { name: '', email: '', type: '', budget: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle') // idle | loading | success

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setStatus('loading')
    // Simulation d'envoi — TODO: connecter à un vrai service (EmailJS, Formspree, etc.)
    setTimeout(() => setStatus('success'), 1800)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-heading" data-aos="fade-up">
          <h2>Parlons de votre <span className="gradient-text">projet</span></h2>
          <p>Réponse sous 24h — Premier échange offert</p>
        </div>

        <div className={styles.layout}>
          {/* Form */}
          <div className={styles.formWrapper} data-aos="fade-right">
            {status === 'success' ? (
              <div className={styles.successState}>
                <CheckCircle size={52} color="#4caf50" strokeWidth={1.5} />
                <h3>Message envoyé !</h3>
                <p>Ahmed revient vers vous sous 24h. Bonne journée !</p>
                <button
                  className={`btn btn-ghost ${styles.resetBtn}`}
                  onClick={() => { setForm(INITIAL); setStatus('idle') }}
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={submit} noValidate>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="name" className={styles.label}>Prénom &amp; Nom *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Sophie Martin"
                      value={form.name}
                      onChange={handle}
                      required
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email" className={styles.label}>Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="sophie@exemple.fr"
                      value={form.email}
                      onChange={handle}
                      required
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="type" className={styles.label}>Type de projet *</label>
                    <select id="type" name="type" value={form.type} onChange={handle} required className={styles.input}>
                      <option value="" disabled>Choisir…</option>
                      <option value="site">Site Internet</option>
                      <option value="app">Application Web ou Mobile</option>
                      <option value="automation">Automatisation &amp; IA</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="budget" className={styles.label}>Budget estimé</label>
                    <select id="budget" name="budget" value={form.budget} onChange={handle} className={styles.input}>
                      <option value="" disabled>Choisir…</option>
                      <option value="lt500">&lt; 500€</option>
                      <option value="500_1000">500 – 1 000€</option>
                      <option value="1000_3000">1 000 – 3 000€</option>
                      <option value="gt3000">&gt; 3 000€</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.label}>Votre message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Décrivez votre projet, vos objectifs, vos contraintes…"
                    value={form.message}
                    onChange={handle}
                    required
                    className={styles.input}
                  />
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary ${styles.submitBtn}`}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <span className={styles.spinner} />
                  ) : (
                    <>
                      <Send size={16} />
                      Envoyer ma demande
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className={styles.info} data-aos="fade-left" data-aos-delay="100">
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Chaque projet commence par une conversation.</h3>
              <p className={styles.infoText}>
                Décrivez votre idée, je vous propose une solution adaptée à votre budget
                et vos objectifs. Sans jargon, sans engagement.
              </p>

              <div className={styles.contactLinks}>
                <a href="mailto:contact@tanika.fr" className={styles.contactLink}>
                  {/* TODO: vérifier l'adresse email */}
                  <span className={styles.contactIcon}><Mail size={18} /></span>
                  <div>
                    <p className={styles.contactLinkLabel}>Email</p>
                    <p className={styles.contactLinkValue}>contact@tanika.fr</p>
                  </div>
                </a>
                <a href="#" className={styles.contactLink}>
                  {/* TODO: mettre le vrai lien LinkedIn d'Ahmed */}
                  <span className={styles.contactIcon}><Linkedin size={18} /></span>
                  <div>
                    <p className={styles.contactLinkLabel}>LinkedIn</p>
                    <p className={styles.contactLinkValue}>linkedin.com/in/ahmed-abdou</p>
                  </div>
                </a>
              </div>

              <div className={styles.reassurance}>
                <div className={styles.reassuranceItem}>
                  <span className={styles.reassuranceIcon}>⚡</span>
                  <span>Réponse sous 24h garantie</span>
                </div>
                <div className={styles.reassuranceItem}>
                  <span className={styles.reassuranceIcon}>🎯</span>
                  <span>Premier échange offert, sans engagement</span>
                </div>
                <div className={styles.reassuranceItem}>
                  <span className={styles.reassuranceIcon}>🔒</span>
                  <span>Vos données restent confidentielles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
