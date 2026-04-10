import { useState, useEffect, useCallback } from 'react'
import './App.css'
import FieldList from './components/FieldList'
import PromptOutput from './components/PromptOutput'

const STORAGE_KEY = 'prompt-builder-state'
const THEME_KEY = 'prompt-builder-theme'

const DEFAULT_FIELDS = [
  { id: crypto.randomUUID(), text: '' },
]

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed.fields) || parsed.fields.length === 0) return null
    return parsed
  } catch {
    return null
  }
}

function loadTheme() {
  return localStorage.getItem(THEME_KEY) || 'dark'
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomize(fields) {
  const picks = fields
    .map(f => {
      const options = f.text.split(',').map(s => s.trim()).filter(Boolean)
      return options.length ? pickRandom(options) : null
    })
    .filter(Boolean)
  return picks.join(', ')
}

export default function App() {
  const saved = loadState()
  const [fields, setFields] = useState(saved?.fields ?? DEFAULT_FIELDS)
  const [output, setOutput] = useState(saved?.output ?? '')
  const [theme, setTheme] = useState(loadTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const handleFieldChange = useCallback((id, text) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, text } : f))
  }, [])

  const handleAddField = useCallback(() => {
    setFields(prev => [...prev, { id: crypto.randomUUID(), text: '' }])
  }, [])

  const handleRemoveField = useCallback((id) => {
    setFields(prev => {
      if (prev.length === 1) return [{ id: crypto.randomUUID(), text: '' }]
      return prev.filter(f => f.id !== id)
    })
  }, [])

  const handleRandomize = useCallback(() => {
    setOutput(randomize(fields))
  }, [fields])

  const handleOutputChange = useCallback((text) => {
    setOutput(text)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ fields, output }))
    }, 300)
    return () => clearTimeout(timer)
  }, [fields, output])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <div className="app">
      <header className="header">
        <div className="header-logo">
          prompt<span>.</span>builder
        </div>
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>
      </header>

      <main className="main">
        <FieldList
          fields={fields}
          onAdd={handleAddField}
          onChange={handleFieldChange}
          onRemove={handleRemoveField}
        />
        <PromptOutput
          value={output}
          onChange={handleOutputChange}
          onRandomize={handleRandomize}
        />
      </main>
    </div>
  )
}
