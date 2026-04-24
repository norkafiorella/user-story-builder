// src/components/SlicingPanel.jsx
import styles from './SlicingPanel.module.css'

const TAG_STYLES = {
  MVP: { bg: 'var(--color-green-bg)', text: 'var(--color-green-text)' },
  Iteración: { bg: 'var(--color-blue-bg)', text: 'var(--color-blue-text)' },
  Mejora: { bg: 'var(--color-amber-bg)', text: 'var(--color-amber-text)' },
}

const COMPLEXITY_STYLES = {
  baja: { label: 'Complejidad baja', color: 'var(--color-green-text)' },
  media: { label: 'Complejidad media', color: 'var(--color-amber-text)' },
  alta: { label: 'Complejidad alta', color: 'var(--color-red-text)' },
}

export default function SlicingPanel({ data }) {
  if (!data) return null

  const { slices, slicingPrinciple } = data

  return (
    <div className={styles.container + ' fade-in'}>
      <div className={styles.explainer}>
        <h3 className={styles.explainerTitle}>¿Qué es el slicing vertical?</h3>
        <p className={styles.explainerText}>
          Slicing es cortar una historia grande en pedazos más pequeños, cada uno capaz de
          entregar valor real al usuario de forma independiente. La palabra clave es "vertical":
          cada slice atraviesa todas las capas del sistema (UI, lógica, base de datos), en
          contraste con el slicing horizontal donde se divide por capas técnicas.
        </p>
        <div className={styles.antiPatternBox}>
          <div className={styles.antiPatternTitle}>❌ Slicing horizontal (incorrecto)</div>
          <div className={styles.antiPatternItems}>
            <span className={styles.techSlice}>Crear tabla en BD</span>
            <span className={styles.techSlice}>Hacer API REST</span>
            <span className={styles.techSlice}>Hacer UI</span>
          </div>
          <div className={styles.antiPatternNote}>Ninguno entrega valor solo. No se puede desplegar ninguno.</div>
        </div>
        <div className={styles.goodPatternBox}>
          <div className={styles.goodPatternTitle}>✓ Slicing vertical (correcto)</div>
          <div className={styles.goodPatternNote}>Cada slice es pequeño, pasa por todas las capas y puede desplegarse solo con valor real para el usuario.</div>
        </div>
      </div>

      {slicingPrinciple && (
        <div className={styles.principle}>
          <span className={styles.principleLabel}>Técnica de slicing aplicada</span>
          <p className={styles.principleText}>{slicingPrinciple}</p>
        </div>
      )}

      <div className={styles.slices}>
        {slices?.map((slice, i) => {
          const tagStyle = TAG_STYLES[slice.tag] || TAG_STYLES['Iteración']
          const complexStyle = COMPLEXITY_STYLES[slice.complexity] || COMPLEXITY_STYLES.media

          return (
            <div key={i} className={styles.sliceCard}>
              <div className={styles.sliceLeft}>
                <div className={styles.sliceOrder}>{i + 1}</div>
                <div className={styles.sliceConnector} />
              </div>
              <div className={styles.sliceRight}>
                <div className={styles.sliceHeader}>
                  <h4 className={styles.sliceTitle}>{slice.title}</h4>
                  <div className={styles.sliceBadges}>
                    <span className={styles.badge} style={{ background: tagStyle.bg, color: tagStyle.text }}>
                      {slice.tag}
                    </span>
                    <span className={styles.complexity} style={{ color: complexStyle.color }}>
                      {complexStyle.label}
                    </span>
                  </div>
                </div>
                <div className={styles.sliceStory}>{slice.story}</div>
                <p className={styles.sliceWhy}>{slice.why}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className={styles.tip}>
        <span className={styles.tipIcon}>→</span>
        <p className={styles.tipText}>
          Recomendación: Entrega el slice 1 (MVP) primero. Recoge feedback real de usuarios
          antes de construir los demás. Muchas veces los slices 3, 4 y 5 nunca se necesitan.
        </p>
      </div>
    </div>
  )
}
