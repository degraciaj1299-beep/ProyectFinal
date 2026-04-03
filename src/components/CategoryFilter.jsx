import './CategoryFilter.css'

const CATEGORY_ICONS = {
  'Mecanica Cuantica':       '⚛',
  'Teoria Cuantica de Campos': '🌀',
  'Computacion Cuantica':    '💻',
  'Historia y Filosofia':    '📖',
  'Matematicas':             '∑',
}

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="category-filter" role="group" aria-label="Filtrar por categoría">
      <button
        className={`cat-btn ${active === '' ? 'active' : ''}`}
        onClick={() => onChange('')}
      >
        Todas
      </button>
      {categories.map(cat => (
        <button
          key={cat}
          className={`cat-btn ${active === cat ? 'active' : ''}`}
          onClick={() => onChange(cat === active ? '' : cat)}
        >
          <span className="cat-icon" aria-hidden="true">{CATEGORY_ICONS[cat] || '📚'}</span>
          {cat.replace('Mecanica Cuantica', 'Mecánica Cuántica')
              .replace('Teoria Cuantica de Campos', 'QFT')
              .replace('Computacion Cuantica', 'Computación Cuántica')
              .replace('Historia y Filosofia', 'Historia & Filosofía')
              .replace('Matematicas', 'Matemáticas')}
        </button>
      ))}
    </div>
  )
}
