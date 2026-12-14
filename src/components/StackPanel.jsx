import { Layers3, X, Trash2, ArrowUpRight } from 'lucide-react'

export default function StackPanel({ selected, onRemove, onClear }) {
  return (
    <aside className="stack-panel">
      <div className="stack-heading">
        <div><span className="stack-icon"><Layers3 size={18} /></span><h3>Your Stack</h3></div>
        <span className="stack-count">{selected.length}</span>
      </div>
      <p className="stack-subtitle">{selected.length} {selected.length === 1 ? 'technology' : 'technologies'} selected</p>
      {selected.length === 0 ? (
        <div className="empty-stack">
          <div className="empty-illustration"><Layers3 size={28} /></div>
          <strong>Your stack is waiting</strong>
          <p>Add technologies from the collection to start building your personal toolkit.</p>
          <span className="empty-hint"><ArrowUpRight size={14} /> Choose a technology to begin</span>
        </div>
      ) : (
        <>
          <div className="selected-list">
            {selected.map((technology) => (
              <div className="selected-item" key={technology.id}>
                <div className="selected-icon">
                  <img src={technology.icon} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                </div>
                <div className="selected-info"><strong>{technology.name}</strong><span>{technology.category}</span></div>
                <button className="remove-one" onClick={() => onRemove(technology)} aria-label={`Remove ${technology.name}`}><X size={16} /></button>
              </div>
            ))}
          </div>
          <div className="stack-summary">
            <div><span>Stack size</span><strong>{selected.length} / 15</strong></div>
            <div className="stack-progress"><span style={{ width: `${(selected.length / 15) * 100}%` }} /></div>
          </div>
          <button className="clear-stack-button" onClick={onClear}><Trash2 size={15} /> Remove All</button>
        </>
      )}
      <div className="stack-tip"><span>✦</span><p><strong>Pro tip</strong> A balanced stack combines tools for the interface, server, and data layer.</p></div>
    </aside>
  )
}