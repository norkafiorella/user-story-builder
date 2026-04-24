// src/components/GherkinPanel.jsx
import styles from './GherkinPanel.module.css'

const TYPE_LABELS = {
  happy: { label: 'Camino feliz', color: 'var(--color-green-text)', bg: 'var(--color-green-bg)' },
  edge: { label: 'Caso alternativo', color: 'var(--color-amber-text)', bg: 'var(--color-amber-bg)' },
  error: { label: 'Caso de error', color: 'var(--color-red-text)', bg: 'var(--color-red-bg)' },
}

function ScenarioCard({ scenario, index }) {
  const typeStyle = TYPE_LABELS[scenario.type] || TYPE_LABELS.edge

  return (
    <div className={styles.scenario}>
      <div className={styles.scenarioHeader}>
        <span className={styles.scenarioNum}>Escenario {index + 1}</span>
        <span className={styles.scenarioTitle}>{scenario.title}</span>
        <span
          className={styles.typeBadge}
          style={{ background: typeStyle.bg, color: typeStyle.color }}
        >
          {typeStyle.label}
        </span>
      </div>

      <div className={styles.steps}>
        <div className={`${styles.step} ${styles.given}`}>
          <span className={styles.keyword}>Dado que</span>
          <span className={styles.stepText}>{scenario.given}</span>
        </div>
        <div className={`${styles.step} ${styles.when}`}>
          <span className={styles.keyword}>Cuando</span>
          <span className={styles.stepText}>{scenario.when}</span>
        </div>
        <div className={`${styles.step} ${styles.then}`}>
          <span className={styles.keyword}>Entonces</span>
          <span className={styles.stepText}>{scenario.then}</span>
        </div>
        {scenario.and && (
          <div className={`${styles.step} ${styles.and}`}>
            <span className={styles.keyword}>Y</span>
            <span className={styles.stepText}>{scenario.and}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function GherkinPanel({ data }) {
  if (!data) return null

  const { gherkin, gherkinExplanation } = data

  return (
    <div className={styles.container + ' fade-in'}>
      <div className={styles.explainer}>
        <h3 className={styles.explainerTitle}>¿Qué es el formato Gherkin?</h3>
        <p className={styles.explainerText}>
          Gherkin convierte criterios de aceptación vagos como "funciona correctamente" en pruebas
          concretas y verificables. Usa tres palabras clave: <strong>Given</strong> (Dado que) para
          describir el estado inicial, <strong>When</strong> (Cuando) para la acción del usuario,
          y <strong>Then</strong> (Entonces) para el resultado esperado. Si no puedes escribirlo
          en Gherkin, la historia aún no está lo suficientemente clara.
        </p>
        <div className={styles.ruleBox}>
          <span className={styles.ruleIcon}>→</span>
          <span>Regla práctica: necesitas al menos 3 escenarios — el camino feliz, un caso borde y un caso de error.</span>
        </div>
      </div>

      <div className={styles.scenarios}>
        {gherkin?.map((scenario, i) => (
          <ScenarioCard key={i} scenario={scenario} index={i} />
        ))}
      </div>

      {gherkinExplanation && (
        <div className={styles.explanation}>
          <span className={styles.explanationLabel}>Por qué estos escenarios</span>
          <p className={styles.explanationText}>{gherkinExplanation}</p>
        </div>
      )}

      <div className={styles.copySection}>
        <p className={styles.copyHint}>
          Estos escenarios son la base para los criterios de aceptación de la historia y para los tests de integración.
          Compártelos con el equipo antes del sprint.
        </p>
      </div>
    </div>
  )
}
