import BookCard from './BookCard.jsx'
import './BookGrid.css'

export default function BookGrid({ books, loading, onSelect }) {
  if (loading) {
    return (
      <div className="book-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="book-skeleton" aria-hidden="true">
            <div className="skeleton-cover" />
            <div className="skeleton-body">
              <div className="skeleton-line w-60" />
              <div className="skeleton-line w-80" />
              <div className="skeleton-line w-40" />
              <div className="skeleton-line w-full" />
              <div className="skeleton-line w-full" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <div className="book-empty">
        <span className="empty-icon" aria-hidden="true">🔭</span>
        <h3>No se encontraron libros</h3>
        <p>Intenta con otros términos de búsqueda o ajusta los filtros.</p>
      </div>
    )
  }

  return (
    <div className="book-grid">
      {books.map(book => (
        <BookCard key={book.id} book={book} onClick={onSelect} />
      ))}
    </div>
  )
}
