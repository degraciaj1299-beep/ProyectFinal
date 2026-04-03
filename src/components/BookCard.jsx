import './BookCard.css'

const LEVEL_COLOR = {
  Principiante: '#16a34a',
  Intermedio: '#0891b2',
  Avanzado: '#dc2626',
}

export default function BookCard({ book, onClick }) {
  return (
    <article
      className="book-card"
      onClick={() => onClick(book)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(book)}
      aria-label={`${book.title} por ${book.author}`}
    >
      <div
        className="book-cover"
        style={{ background: `linear-gradient(135deg, ${book.color}cc 0%, ${book.color}44 100%)` }}
      >
        <div className="book-cover-spine" style={{ background: book.color }} />
        <span className="book-cover-icon" aria-hidden="true">📚</span>
        <div className="book-cover-year">{book.year}</div>
      </div>

      <div className="book-info">
        <div className="book-meta-top">
          <span
            className="book-level"
            style={{ color: LEVEL_COLOR[book.level], borderColor: LEVEL_COLOR[book.level] + '44', background: LEVEL_COLOR[book.level] + '11' }}
          >
            {book.level}
          </span>
          <span className="book-category">{book.category.replace('Mecanica Cuantica', 'Mecánica Cuántica').replace('Teoria Cuantica de Campos', 'QFT').replace('Computacion Cuantica', 'Computación Cuántica').replace('Historia y Filosofia', 'Historia & Filosofía').replace('Matematicas', 'Matemáticas')}</span>
        </div>

        <h2 className="book-title">{book.title}</h2>
        <p className="book-author">{book.author}</p>
        <p className="book-description">{book.description}</p>
      </div>

      <div className="book-card-footer">
        <button className="book-detail-btn" tabIndex={-1} aria-hidden="true">
          Ver detalles →
        </button>
      </div>
    </article>
  )
}
