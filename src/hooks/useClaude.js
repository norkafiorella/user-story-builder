// src/hooks/useClaude.js
// Centraliza todas las llamadas a la API de Anthropic.
//
// SEGURIDAD:
//   - Para desarrollo local: crea un .env con VITE_ANTHROPIC_API_KEY=sk-ant-...
//   - Para producción: NUNCA expongas la key en el frontend.
//     Usa un backend proxy (Node/Express, FastAPI, etc.) que agregue la key server-side.

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL   = 'claude-sonnet-4-20250514'

export async function callClaude(prompt, systemPrompt = '') {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

  const body = {
    model: MODEL,
    max_tokens: 2000,
    messages: [{ role: 'user', content: prompt }],
  }

  if (systemPrompt) body.system = systemPrompt

  const headers = {
    'Content-Type': 'application/json',
    'anthropic-version': '2023-06-01',
  }

  // En desarrollo con Vite y CORS habilitado
  if (apiKey) {
    headers['x-api-key'] = apiKey
    // Anthropic requiere este header para evitar CORS en dev
    headers['anthropic-dangerous-direct-browser-access'] = 'true'
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message || `HTTP ${response.status}`)
  }

  const data = await response.json()
  return data.content.map((b) => b.text || '').join('')
}

// Parsea JSON de forma segura eliminando bloques de código markdown
export function parseJSON(raw) {
  const clean = raw.replace(/```json\n?|```/g, '').trim()
  return JSON.parse(clean)
}
