import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import TechnologyCard from './TechnologyCard'
import StackPanel from './StackPanel'

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Language', 'Styling', 'DevOps', 'Tools']

export default function TechnologySection({ technologies, selected, onAdd, onRemove, onClear }) {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => technologies.filter((technology) => {
    const matchesCategory = category === 'All' || technology.category === category
    const term = search.trim().toLowerCase()
    const matchesSearch = !term || `${technology.name} ${technology.description} ${technology.category}`.toLowerCase().includes(term)
    return matchesCategory && matchesSearch
  }), [technologies, category, search])

  const selectedIds = useMemo(() => new Set(selected.map((item) => item.id)), [selected])

  return (
    <section className="technology-section section-space" id="technologies">
      <div className="container">
        <div className="section-heading">
          <div><span className="section-kicker">THE TOOLBOX</span><h2>Find your <span className="gradient-text">tech stack.</span></h2><p>Explore the technologies shaping the web. Choose the tools that match the way you want to build.</p></div>
          <div className="collection-count"><strong>{technologies.length.toString().padStart(2, '0')}</strong><span>CURATED TOOLS</span></div>
        </div>
        <div className="builder-layout">
          <div className="technology-browser">
            <div className="filter-toolbar">
              <div className="category-filters" aria-label="Filter by category">
                {categories.map((item) => <button key={item} className={category === item ? 'filter-pill active' : 'filter-pill'} onClick={() => setCategory(item)}>{item}</button>)}
              </div>
              <label className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search technologies..." aria-label="Search technologies" /></label>
            </div>
            <div className="results-line"><span><SlidersHorizontal size={14} /> Showing <strong>{filtered.length}</strong> technologies</span><span>Choose your essentials <span className="sparkle">✦</span></span></div>
            {filtered.length ? (
              <div className="technology-grid">
                {filtered.map((technology) => <TechnologyCard key={technology.id} technology={technology} added={selectedIds.has(technology.id)} onAdd={onAdd} />)}
              </div>
            ) : (
              <div className="no-results"><Search size={26} /><strong>No technologies found</strong><p>Try another keyword or choose a different category.</p><button onClick={() => { setSearch(''); setCategory('All') }}>Clear filters</button></div>
            )}
          </div>
          <StackPanel selected={selected} onRemove={onRemove} onClear={onClear} />
        </div>
      </div>
    </section>
  )
}