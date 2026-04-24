// src/components/StoryForm.jsx
import { useState } from 'react'
import styles from './StoryForm.module.css'

const EXAMPLES = [
  {
    role: 'usuario registrado en la tienda',
    action: 'filtrar productos por categoría, precio y disponibilidad',
    benefit: 'encontrar rápido lo que necesito sin revisar todo el catálogo',
    context: 'La tienda tiene más de 5000 productos. Los filtros deben combinarse entre sí.',
  },
  {
    role: 'administrador del sistema',
    action: 'ver un dashboard con métricas de usuarios activos y ventas del día',
    benefit: 'tomar decisiones informadas sin tener que exportar reportes manualmente',
    context: 'Los datos deben refrescarse cada 5 minutos. Solo visible para roles admin.',
  },
  {
    role: 'cliente con cuenta creada',
    action: 'recuperar mi contraseña olvidada usando mi correo electrónico',
    benefit: 'volver a acceder a mi cuenta sin necesitar soporte humano',
    context: 'El enlace de recuperación debe expirar en 24 horas.',
  },
]

export default function StoryForm({ onGenerate, loading }) {
  const [role, setRole] = useState('')
  const [action, setAction] = useState('')
  const [benefit, setBenefit] = useState('')
  const [context, setContext] = useState('')

  function loadExample(ex) {
    setRole(ex.role)
    setAction(ex.action)
    setBenefit(ex.benefit)
    setContext(ex.context)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!role.trim() || !action.trim() || !benefit.trim()) return
    onGenerate({ role: role.trim(), action: action.trim(), benefit: benefit.trim(), context: context.trim() })
  }

  const preview = role && action && benefit
    ? `Como ${role}, quiero ${action}, para ${benefit}.`
    : null

  return (
    <div className={styles.container}>
      <div className={styles.intro}>
        <h2 className={styles.introTitle}>¿Qué es una historia de usuario?</h2>
        <p className={styles.introText}>
          Una historia de usuario describe una funcionalidad desde la perspectiva de quien la necesita, no desde la perspectiva técnica.
          El formato estándar es: <strong>"Como [rol] quiero [acción] para [beneficio]"</strong>.
          El beneficio es la parte más importante: sin él, no sabes cuándo la historia está realmente terminada.
        </p>
      </div>

      <div className={styles.examples}>
        <span className={styles.examplesLabel}>Cargar ejemplo:</span>
        {EXAMPLES.map((ex, i) => (
          <button key={i} className={styles.exampleBtn} onClick={() => loadExample(ex)} type="button">
            Ejemplo {i + 1}
          </button>
        ))}
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label}>¿Quién es el usuario?</label>
          <input
            type="text"
            value={role}
            onChange={e => setRole(e.target.value)}
            placeholder="Ej: usuario registrado, administrador, cliente con carrito..."
          />
          <p className={styles.hint}>
            Sé específico. "usuario" es demasiado vago. Piensa en qué rol tiene esa persona en el sistema.
          </p>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>¿Qué quiere hacer?</label>
          <textarea
            value={action}
            onChange={e => setAction(e.target.value)}
            placeholder="Ej: filtrar productos por categoría y precio sin recargar la página..."
          />
          <p className={styles.hint}>
            Describe la acción en términos de negocio, no técnicos. Evita decir "hacer clic en un botón".
          </p>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>¿Para qué? (beneficio real)</label>
          <textarea
            value={benefit}
            onChange={e => setBenefit(e.target.value)}
            placeholder="Ej: encontrar rápido lo que busco sin revisar todo el catálogo..."
          />
          <p className={styles.hint}>
            Este es el "por qué". Evita respuestas circulares como "para poder usar la funcionalidad".
            El beneficio debe ser algo que le importe al usuario o al negocio.
          </p>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Contexto adicional <span style={{ fontWeight: 400, color: 'var(--color-text-3)' }}>(opcional)</span></label>
          <textarea
            value={context}
            onChange={e => setContext(e.target.value)}
            placeholder="¿Reglas de negocio? ¿Restricciones técnicas? ¿Qué NO incluye esta historia?"
          />
          <p className={styles.hint}>
            Más contexto = mejor análisis y mejores preguntas de clarificación.
          </p>
        </div>

        {preview && (
          <div className={styles.preview}>
            <span className={styles.previewLabel}>Vista previa</span>
            <p className={styles.previewText}>{preview}</p>
          </div>
        )}

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={!role || !action || !benefit || loading}
        >
          {loading ? (
            <span className={styles.loadingInner}>
              <span className={styles.spinner} />
              Analizando con IA...
            </span>
          ) : (
            'Generar análisis completo →'
          )}
        </button>
      </form>
    </div>
  )
}
