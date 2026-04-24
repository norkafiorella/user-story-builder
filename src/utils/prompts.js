// src/utils/prompts.js
// Todos los prompts de la aplicación centralizados aquí
// Facilita ajustar el comportamiento sin tocar los componentes

export function buildStoryPrompt(role, action, benefit, context) {
  return `Eres un experto en metodologías ágiles y escritura de historias de usuario.
  
Dado:
- Rol de usuario: "${role}"
- Acción deseada: "${action}"
- Beneficio esperado: "${benefit}"
${context ? `- Contexto adicional: "${context}"` : ''}

Realiza las siguientes 4 tareas y responde SOLO en JSON válido, sin backticks, sin markdown, sin texto extra:

{
  "story": "Historia mejorada en formato: Como [rol] quiero [acción clara] para [beneficio de negocio real]",
  "invest": {
    "I": {"score": "pass|warn|fail", "explanation": "Independiente: ¿puede desarrollarse sin depender de otra historia?", "feedback": "feedback específico en español"},
    "N": {"score": "pass|warn|fail", "explanation": "Negociable: ¿la solución es flexible, no un contrato rígido?", "feedback": "..."},
    "V": {"score": "pass|warn|fail", "explanation": "Valiosa: ¿entrega valor real a un usuario o al negocio?", "feedback": "..."},
    "E": {"score": "pass|warn|fail", "explanation": "Estimable: ¿el equipo puede estimar el esfuerzo?", "feedback": "..."},
    "S": {"score": "pass|warn|fail", "explanation": "Small: ¿cabe en un sprint (1-2 semanas)?", "feedback": "..."},
    "T": {"score": "pass|warn|fail", "explanation": "Testeable: ¿tiene criterios de aceptación claros?", "feedback": "..."}
  },
  "investSummary": "Evaluación general en 2 oraciones: qué está bien y qué mejorar",
  "gherkin": [
    {
      "title": "título del escenario",
      "type": "happy",
      "given": "el estado inicial del sistema/usuario",
      "when": "la acción que realiza el usuario",
      "then": "el resultado observable esperado",
      "and": "condición adicional opcional (puede ser string vacío)"
    },
    {
      "title": "caso borde o alternativo",
      "type": "edge",
      "given": "...", "when": "...", "then": "...", "and": ""
    },
    {
      "title": "caso de error o fallo",
      "type": "error",
      "given": "...", "when": "...", "then": "...", "and": ""
    }
  ],
  "gherkinExplanation": "Por qué estos 3 escenarios cubren los casos más importantes de esta historia",
  "slices": [
    {
      "order": 1,
      "title": "nombre del slice",
      "story": "Como [rol] quiero [versión reducida de la acción] para [beneficio parcial pero real]",
      "why": "Qué valor entrega este slice y por qué va antes que los demás",
      "tag": "MVP",
      "complexity": "baja|media|alta"
    }
  ],
  "slicingPrinciple": "Qué principio de slicing se aplicó aquí (ej: por flujo feliz primero, por tipo de usuario, por regla de negocio)",
  "questions": [
    {
      "question": "Pregunta funcional sin respuesta",
      "category": "Negocio|UX|Técnico|Integración|Datos|Seguridad",
      "impact": "Qué pasa si no se responde antes del sprint",
      "priority": "alta|media|baja"
    }
  ]
}`
}
