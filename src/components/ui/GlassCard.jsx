import styles from './GlassCard.module.css'

export default function GlassCard({ children, className = '', style = {}, ...props }) {
  return (
    <div className={`${styles.card} ${className}`} style={style} {...props}>
      {children}
    </div>
  )
}
