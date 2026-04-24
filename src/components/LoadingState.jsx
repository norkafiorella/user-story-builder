// src/components/LoadingState.jsx
import styles from './LoadingState.module.css'

const STEPS = [
  { id: 'invest',    label: 'Analizando criterios INVEST...' },
  { id: 'gherkin',   label: 'Generando escenarios Gherkin...' },
  { id: 'slicing',   label: 'Calculando slices verticales...' },
  { id: 'questions', label: 'Identificando preguntas funcionales...' },
]

export default function LoadingState({ currentStep }) {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} />
      <div className={styles.steps}>
        {STEPS.map((step) => {
          const isCurrent = step.id === currentStep
          const isDone = STEPS.findIndex(s => s.id === currentStep) > STEPS.findIndex(s => s.id === step.id)
          return (
            <div
              key={step.id}
              className={[
                styles.step,
                isCurrent ? styles.current : '',
                isDone ? styles.done : '',
              ].join(' ')}
            >
              <span className={styles.dot} />
              <span className={styles.stepLabel}>{step.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
