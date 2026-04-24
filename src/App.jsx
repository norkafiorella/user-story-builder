// src/App.jsx
import { useState } from 'react'
import Header from './components/Header'
import Tabs from './components/Tabs'
import StoryForm from './components/StoryForm'
import InvestPanel from './components/InvestPanel'
import GherkinPanel from './components/GherkinPanel'
import SlicingPanel from './components/SlicingPanel'
import QuestionsPanel from './components/QuestionsPanel'
import LoadingState from './components/LoadingState'
import { callClaude, parseJSON } from './hooks/useClaude'
import { buildStoryPrompt } from './utils/prompts'
import styles from './App.module.css'

const TAB_ORDER = ['form', 'invest', 'gherkin', 'slicing', 'questions']

export default function App() {
  const [activeTab, setActiveTab] = useState('form')
  const [loading, setLoading] = useState(false)
  const [loadingStep, setLoadingStep] = useState(null)
  const [completed, setCompleted] = useState([])
  const [error, setError] = useState(null)
  const [analysisData, setAnalysisData] = useState(null)

  async function handleGenerate({ role, action, benefit, context }) {
    setLoading(true)
    setError(null)
    setAnalysisData(null)
    setCompleted([])
    setLoadingStep('invest')
    setActiveTab('invest')

    try {
      const prompt = buildStoryPrompt(role, action, benefit, context)
      const raw = await callClaude(prompt)
      const data = parseJSON(raw)
      setAnalysisData(data)
      setCompleted(TAB_ORDER.filter(t => t !== 'form'))
    } catch (err) {
      console.error('Error calling Claude API:', err)
      setError(
        err.message.includes('401')
          ? 'Error de autenticación. Configura VITE_ANTHROPIC_API_KEY en tu archivo .env'
          : `Error al generar el análisis: ${err.message}`
      )
      setActiveTab('form')
    } finally {
      setLoading(false)
      setLoadingStep(null)
    }
  }

  function renderPanel() {
    if (activeTab === 'form') {
      return <StoryForm onGenerate={handleGenerate} loading={loading} />
    }
    if (loading && activeTab !== 'form') {
      return <LoadingState currentStep={loadingStep} />
    }
    if (!analysisData) {
      return (
        <div className={styles.emptyState}>
          <p>Completa el formulario y genera el análisis para ver los resultados.</p>
        </div>
      )
    }
    switch (activeTab) {
      case 'invest':    return <InvestPanel    data={analysisData} />
      case 'gherkin':   return <GherkinPanel   data={analysisData} />
      case 'slicing':   return <SlicingPanel   data={analysisData} />
      case 'questions': return <QuestionsPanel data={analysisData} />
      default:          return null
    }
  }

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <Tabs
            active={activeTab}
            onSelect={setActiveTab}
            completed={completed}
            loading={loading}
          />
          {error && (
            <div className={styles.errorBanner}>
              <strong>Error:</strong> {error}
            </div>
          )}
          <div className={styles.content}>
            {renderPanel()}
          </div>
        </div>
      </main>
    </div>
  )
}
