import { useEffect } from 'react'
import './BookModal.css'

const LEVEL_COLOR = {
  Principiante: '#16a34a',
  Intermedio: '#0891b2',
  Avanzado: '#dc2626',
}

export default function BookModal({ book, onClose }) {
  useEffect(() => {
    const handleKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>

        <div
          className="modal-cover"
          style={{ background: `linear-gradient(135deg, ${book.color}cc 0%, ${book.color}33 100%)` }}
        >
          <div className="modal-cover-spine" style={{ background: book.color }} />
          <span className="modal-cover-icon" aria-hidden="true">📚</span>
        </div>

        <div className="modal-body">
          <div className="modal-badges">
            <span
              className="badge-level"
              style={{
                color: LEVEL_COLOR[book.level],
                borderColor: LEVEL_COLOR[book.level] + '55',
                background: LEVEL_COLOR[book.level] + '15',
              }}
            >
              {book.level}
            </span>
            <span className="badge-category">
              {book.category
                .replace('Mecanica Cuantica', 'Mecánica Cuántica')
                .replace('Teoria Cuantica de Campos', 'Teoría Cuántica de Campos')
                .replace('Computacion Cuantica', 'Computación Cuántica')
                .replace('Historia y Filosofia', 'Historia & Filosofía')
                .replace('Matematicas', 'Matemáticas')}
            </span>
          </div>

          <h2 className="modal-title">{book.title}</h2>
          <p className="modal-author">{book.author}</p>
          <p className="modal-description">{book.description}</p>

          <dl className="modal-details">
            <div>
              <dt>Año de publicación</dt>
              <dd>{book.year}</dd>
            </div>
            {book.isbn && (
              <div>
                <dt>ISBN</dt>
                <dd>{book.isbn}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  )
}
