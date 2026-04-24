// src/components/QuestionsPanel.jsx
import styles from './QuestionsPanel.module.css'

const CATEGORY_STYLES = {
  Negocio:     { bg: 'var(--color-purple-bg)', text: 'var(--color-purple-text)' },
  UX:          { bg: 'var(--color-coral-bg)',  text: 'var(--color-coral-text)'  },
  Técnico:     { bg: 'var(--color-blue-bg)',   text: 'var(--color-blue-text)'   },
  Integración: { bg: 'var(--color-teal-bg)',   text: 'var(--color-teal-text)'   },
  Datos:       { bg: 'var(--color-amber-bg)',  text: 'var(--color-amber-text)'  },
  Seguridad:   { bg: 'var(--color-red-bg)',    text: 'var(--color-red-text)'    },
}

const PRIORITY_ORDER = { alta: 0, media: 1, baja: 2 }
const PRIORITY_STYLES = {
  alta:  { label: 'Prioridad alta',  color: 'var(--color-red-text)'   },
  media: { label: 'Prioridad media', color: 'var(--color-amber-text)' },
  baja:  { label: 'Prioridad baja',  color: 'var(--color-text-3)'     },
}

export default function QuestionsPanel({ data }) {
  if (!data) return null

  const { questions } = data

  const sorted = [...(questions || [])].sort(
    (a, b) => (PRIORITY_ORDER[a.priority] ?? 1) - (PRIORITY_ORDER[b.priority] ?? 1)
  )

  return (
    <div className={styles.container + ' fade-in'}>
      <div className={styles.explainer}>
        <h3 className={styles.explainerTitle}>¿Por qué quedan preguntas sin responder?</h3>
        <p className={styles.explainerText}>
          Una historia bien escrita reduce ambigüedades, pero nunca las elimina todas.
          Estas preguntas representan riesgos reales: si no se responden antes del sprint,
          el equipo de desarrollo tomará decisiones por su cuenta que pueden no alinearse
          con las expectativas del negocio. Esto es parte del <strong>Definition of Ready</strong>:
          una historia está lista para el sprint solo cuando sus preguntas críticas están respondidas.
        </p>
      </div>

      <div className={styles.questions}>
        {sorted.map((q, i) => {
          const catStyle = CATEGORY_STYLES[q.category] || CATEGORY_STYLES['Negocio']
          const priStyle = PRIORITY_STYLES[q.priority] || PRIORITY_STYLES.media

          return (
            <div key={i} className={styles.questionCard}>
              <div className={styles.questionTop}>
                <span className={styles.questionMark}>?</span>
                <p className={styles.questionText}>{q.question}</p>
              </div>
              <div className={styles.questionMeta}>
                <span
                  className={styles.categoryBadge}
                  style={{ background: catStyle.bg, color: catStyle.text }}
                >
                  {q.category}
                </span>
                <span className={styles.priority} style={{ color: priStyle.color }}>
                  {priStyle.label}
                </span>
              </div>
              {q.impact && (
                <div className={styles.impact}>
                  <span className={styles.impactLabel}>Si no se responde:</span>
                  <span className={styles.impactText}>{q.impact}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className={styles.footer}>
        <div className={styles.footerTitle}>¿Qué hacer con estas preguntas?</div>
        <ol className={styles.footerList}>
          <li>Lleva las preguntas de <strong>prioridad alta</strong> a la próxima reunión de refinamiento.</li>
          <li>Respóndelas con el Product Owner o stakeholder correspondiente.</li>
          <li>Agrega las respuestas como criterios de aceptación adicionales a la historia.</li>
          <li>Solo entonces la historia está lista para entrar al sprint.</li>
        </ol>
      </div>
    </div>
  )
}
