# Constructor de Historias de Usuario

Aplicación React + Vite que ayuda a crear y analizar historias de usuario de calidad, con:

- **Criterio INVEST** — evalúa cada letra con feedback específico
- **Formato Gherkin** — genera 3 escenarios de aceptación (happy path, borde, error)
- **Slicing vertical** — divide la historia en slices entregables ordenados por prioridad
- **Preguntas de clarificación** — identifica dudas funcionales antes del sprint
- **Explicaciones para principiantes** — cada sección explica el "por qué" del concepto

---

## Requisitos

- Node.js 18+
- npm 9+
- API key de Anthropic ([conseguir aquí](https://console.anthropic.com/))

---

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar API key
cp .env.example .env
# Edita .env y agrega tu VITE_ANTHROPIC_API_KEY

# 3. Iniciar en desarrollo
npm run dev
```

Abre http://localhost:5173 en tu navegador.

---

## Estructura del proyecto

```
src/
├── App.jsx                    # Componente raíz, maneja estado global
├── App.module.css
├── index.css                  # Variables CSS globales (colores, tipografía)
├── main.jsx                   # Entry point de React
│
├── hooks/
│   └── useClaude.js           # Función para llamar a la API de Anthropic
│
├── utils/
│   └── prompts.js             # Todos los prompts centralizados
│
└── components/
    ├── Header.jsx / .module.css
    ├── Tabs.jsx / .module.css         # Navegación entre pestañas
    ├── LoadingState.jsx / .module.css # Estado de carga con pasos
    ├── StoryForm.jsx / .module.css    # Formulario de entrada (paso 1)
    ├── InvestPanel.jsx / .module.css  # Análisis INVEST (paso 2)
    ├── GherkinPanel.jsx / .module.css # Escenarios Gherkin (paso 3)
    ├── SlicingPanel.jsx / .module.css # Slicing vertical (paso 4)
    └── QuestionsPanel.jsx / .module.css # Preguntas (paso 5)
```

---

## Cómo funciona

1. El usuario completa el formulario con **rol**, **acción** y **beneficio**
2. Al generar, se hace **una sola llamada a la API** de Claude que devuelve JSON con todos los análisis
3. Los resultados se distribuyen entre las pestañas
4. Cada pestaña incluye una explicación educativa del concepto

---

## Personalización

### Cambiar el modelo de IA

En `src/hooks/useClaude.js`:

```js
const MODEL = 'claude-sonnet-4-20250514' // cambia aquí
```

### Ajustar los prompts

Todos los prompts están en `src/utils/prompts.js`. Puedes modificar:
- El número de escenarios Gherkin
- Los criterios de slicing
- Las categorías de preguntas

### Agregar más ejemplos en el formulario

En `src/components/StoryForm.jsx`, edita el array `EXAMPLES`.

---

## Producción

> ⚠️ **IMPORTANTE**: Nunca expongas tu API key en el frontend en producción.

Para producción, crea un backend proxy simple (Node/Express, Python/FastAPI, etc.) que:
1. Reciba la petición del frontend sin API key
2. Agregue la API key en el servidor
3. Reenvíe a la API de Anthropic

```bash
npm run build   # genera carpeta dist/
npm run preview # previsualiza el build
```

---

## Conceptos incluidos

| Concepto | Descripción |
|----------|-------------|
| **INVEST** | Independent, Negotiable, Valuable, Estimable, Small, Testeable |
| **Gherkin** | Given / When / Then — formato para criterios de aceptación |
| **Slicing vertical** | Dividir historias por valor, no por capas técnicas |
| **Definition of Ready** | Condiciones para que una historia entre al sprint |
