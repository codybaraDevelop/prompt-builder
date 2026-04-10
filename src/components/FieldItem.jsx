import { useRef, useEffect } from 'react'

export default function FieldItem({ index, field, onChange, onRemove }) {
  const ref = useRef(null)

  // Auto-resize textarea
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.max(72, el.scrollHeight) + 'px'
  }, [field.text])

  const handleChange = (e) => {
    onChange(field.id, e.target.value)
  }

  return (
    <div className="field-item">
      <span className="field-number">{index + 1}</span>
      <textarea
        ref={ref}
        className="field-textarea"
        value={field.text}
        onChange={handleChange}
        placeholder={`option 1, option 2, option 3…`}
        rows={3}
      />
      <button
        className="field-remove"
        onClick={() => onRemove(field.id)}
        title="Remove field"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>
  )
}
