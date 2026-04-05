import styles from './Badge.module.css'

export default function Badge({ children, animated = false, style = {} }) {
  return (
    <span
      className={`${styles.badge} ${animated ? styles.animated : ''}`}
      style={style}
    >
      {children}
    </span>
  )
}
