import FieldItem from './FieldItem'

export default function FieldList({ fields, onAdd, onChange, onRemove }) {
  return (
    <div className="panel-left">
      <div className="panel-header">
        <span className="panel-label">Input fields</span>
        <button className="btn-add" onClick={onAdd}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Add field
        </button>
      </div>

      <div className="fields-list">
        {fields.length === 0 ? (
          <div className="fields-empty">
            <svg className="fields-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="3"/>
              <path d="M8 12h8M12 8v8"/>
            </svg>
            <span>No fields yet — add one</span>
          </div>
        ) : (
          fields.map((field, index) => (
            <FieldItem
              key={field.id}
              index={index}
              field={field}
              onChange={onChange}
              onRemove={onRemove}
            />
          ))
        )}
      </div>
    </div>
  )
}
