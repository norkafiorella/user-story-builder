// src/components/Tabs.jsx
import styles from './Tabs.module.css'

const TABS = [
  { id: 'form',      label: '1. Definir',   icon: '✎' },
  { id: 'invest',    label: '2. INVEST',    icon: '⊞' },
  { id: 'gherkin',   label: '3. Gherkin',   icon: '◇' },
  { id: 'slicing',   label: '4. Slicing',   icon: '▤' },
  { id: 'questions', label: '5. Preguntas', icon: '?' },
]

export default function Tabs({ active, onSelect, completed, loading }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        {TABS.map((tab) => {
          const isDone = completed.includes(tab.id)
          const isActive = active === tab.id
          const isDisabled = tab.id !== 'form' && !completed.includes(tab.id) && !isActive && !loading

          return (
            <button
              key={tab.id}
              className={[
                styles.tab,
                isActive ? styles.active : '',
                isDone ? styles.done : '',
                isDisabled ? styles.disabled : '',
              ].join(' ')}
              onClick={() => !isDisabled && onSelect(tab.id)}
              disabled={isDisabled}
            >
              <span className={styles.tabIcon}>{isDone && !isActive ? '✓' : tab.icon}</span>
              <span className={styles.tabLabel}>{tab.label}</span>
              {loading && isActive && <span className={styles.tabSpinner} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
