import './SearchBar.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        className="search-input"
        placeholder="Buscar por título, autor o descripción…"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Buscar libros"
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')} aria-label="Limpiar búsqueda">
          ✕
        </button>
      )}
    </div>
  )
}
