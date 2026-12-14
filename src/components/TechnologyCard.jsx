import { Star, Check, Plus } from 'lucide-react'

export default function TechnologyCard({ technology, added, onAdd }) {
  return (
    <article className={`technology-card ${added ? 'technology-card-added' : ''}`}>
      <div className="card-top">
        <div className="tech-icon-wrap">
          <img src={technology.icon} alt={`${technology.name} logo`} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }} />
          <span className="icon-fallback">{technology.name.slice(0, 2)}</span>
        </div>
        <span className="tech-badge">{technology.badge}</span>
      </div>
      <div className="card-title-row">
        <h3>{technology.name}</h3>
        <span className="rating"><Star size={14} fill="currentColor" /> {technology.rating.toFixed(1)}</span>
      </div>
      <p className="tech-description">{technology.description}</p>
      <div className="card-meta">
        <span className="category-chip">{technology.category}</span>
        <span className={`difficulty difficulty-${technology.difficulty.toLowerCase().replaceAll(' ', '-')}`}>{technology.difficulty}</span>
      </div>
      <button className={`add-button ${added ? 'added' : ''}`} onClick={() => onAdd(technology)} disabled={added}>
        {added ? <><Check size={16} /> Added to Stack</> : <><Plus size={16} /> Add to Stack</>}
      </button>
    </article>
  )
}