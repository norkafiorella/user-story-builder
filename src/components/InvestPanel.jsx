// src/components/InvestPanel.jsx
import styles from './InvestPanel.module.css'

const INVEST_META = {
  I: {
    word: 'Independiente',
    description: 'La historia debe poder desarrollarse y desplegarse sin depender de otra historia. Si están acopladas, divídelas o hazlas una sola.',
    icon: '⊞',
  },
  N: {
    word: 'Negociable',
    description: 'No es un contrato. La forma de implementarla puede cambiar hasta que entra al sprint. Lo que no cambia es el "para qué".',
    icon: '⇄',
  },
  V: {
    word: 'Valiosa',
    description: 'Debe entregar valor real a alguien (usuario o negocio). Si solo sirve para algo técnico interno, no es una historia de usuario.',
    icon: '◆',
  },
  E: {
    word: 'Estimable',
    description: 'El equipo debe poder estimar el esfuerzo. Si no pueden, falta información, es muy grande o muy técnicamente incierta.',
    icon: '≈',
  },
  S: {
    word: 'Small (Pequeña)',
    description: 'Debe completarse en un sprint (1-2 semanas). Si es demasiado grande, aplica slicing para dividirla en historias más pequeñas.',
    icon: '▪',
  },
  T: {
    word: 'Testeable',
    description: 'Debe tener criterios de aceptación concretos. Si no puedes escribir un test que pase/falle, la historia no está clara.',
    icon: '✓',
  },
}

const SCORE_STYLES = {
  pass: { label: 'Cumple', bg: 'var(--color-green-bg)', text: 'var(--color-green-text)', icon: '✓' },
  warn: { label: 'Parcial', bg: 'var(--color-amber-bg)', text: 'var(--color-amber-text)', icon: '~' },
  fail: { label: 'Mejorar', bg: 'var(--color-red-bg)', text: 'var(--color-red-text)', icon: '✗' },
}

export default function InvestPanel({ data }) {
  if (!data) return null

  const { story, invest, investSummary } = data

  return (
    <div className={styles.container + ' fade-in'}>
      {/* Historia mejorada */}
      <div className={styles.storyCard}>
        <div className={styles.storyLabel}>Historia generada</div>
        <p className={styles.storyText}>{story}</p>
      </div>

      {/* Explicación del criterio INVEST */}
      <div className={styles.explainer}>
        <h3 className={styles.explainerTitle}>¿Qué es el criterio INVEST?</h3>
        <p className={styles.explainerText}>
          INVEST es un acrónimo creado por Bill Wake para recordar las 6 características
          de una buena historia de usuario. Funciona como checklist: si una historia no
          cumple algún criterio, hay que reescribirla antes de que entre al sprint.
        </p>
      </div>

      {/* Grid INVEST */}
      <div className={styles.grid}>
        {Object.entries(INVEST_META).map(([letter, meta]) => {
          const evaluation = invest?.[letter]
          const score = evaluation?.score || 'warn'
          const style = SCORE_STYLES[score] || SCORE_STYLES.warn

          return (
            <div key={letter} className={styles.investCard}>
              <div className={styles.cardTop}>
                <div className={styles.letterWrap}>
                  <span className={styles.letter}>{letter}</span>
                  <span className={styles.word}>{meta.word}</span>
                </div>
                <span
                  className={styles.badge}
                  style={{ background: style.bg, color: style.text }}
                >
                  {style.icon} {style.label}
                </span>
              </div>

              <p className={styles.principle}>{meta.description}</p>

              {evaluation?.feedback && (
                <div className={styles.feedback}>
                  <span className={styles.feedbackLabel}>Análisis de tu historia:</span>
                  <p className={styles.feedbackText}>{evaluation.feedback}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Resumen */}
      {investSummary && (
        <div className={styles.summary}>
          <span className={styles.summaryLabel}>Evaluación general</span>
          <p className={styles.summaryText}>{investSummary}</p>
        </div>
      )}
    </div>
  )
}
