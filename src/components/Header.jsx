// src/components/Header.jsx
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span className={styles.logoText}>Story Builder</span>
        </div>
        <div className={styles.tagline}>
          Crea historias de usuario con criterios INVEST · Gherkin · Slicing
        </div>
      </div>
    </header>
  )
}
