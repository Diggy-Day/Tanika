import styles from './Orb.module.css'

export default function Orb({ size = 480, style = {} }) {
  return (
    <div
      className={styles.orb}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    />
  )
}
