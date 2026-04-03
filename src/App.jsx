import { useState, useEffect, useCallback } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import BookGrid from './components/BookGrid.jsx'
import BookModal from './components/BookModal.jsx'
import './App.css'

const FALLBACK_BOOKS = [
  { id: 1, title: "The Principles of Quantum Mechanics", author: "Paul A. M. Dirac", year: 1930, category: "Mecanica Cuantica", description: "La obra fundamental que estableció los principios formales de la mecánica cuántica.", level: "Avanzado", color: "#4f46e5" },
  { id: 2, title: "Introduction to Quantum Mechanics", author: "David J. Griffiths", year: 1995, category: "Mecanica Cuantica", description: "El texto introductorio más popular a nivel mundial. Accesible, claro y con excelentes ejercicios.", level: "Intermedio", color: "#0891b2" },
  { id: 3, title: "Modern Quantum Mechanics", author: "J. J. Sakurai & J. Napolitano", year: 1985, category: "Mecanica Cuantica", description: "Referencia avanzada que aborda la mecánica cuántica desde una perspectiva moderna y rigurosa.", level: "Avanzado", color: "#7c3aed" },
  { id: 4, title: "Quantum Mechanics: Concepts and Applications", author: "Nouredine Zettili", year: 2009, category: "Mecanica Cuantica", description: "Combinación equilibrada de teoría y práctica con cientos de problemas resueltos.", level: "Intermedio", color: "#059669" },
  { id: 5, title: "An Introduction to Quantum Field Theory", author: "Peskin & Schroeder", year: 1995, category: "Teoria Cuantica de Campos", description: "El texto de referencia estándar para teoría cuántica de campos.", level: "Avanzado", color: "#b45309" },
  { id: 6, title: "Quantum Field Theory", author: "Mark Srednicki", year: 2007, category: "Teoria Cuantica de Campos", description: "Presentación moderna y pedagógica de QFT.", level: "Avanzado", color: "#dc2626" },
  { id: 7, title: "Quantum Theory of Fields (Vol. I–III)", author: "Steven Weinberg", year: 1995, category: "Teoria Cuantica de Campos", description: "La serie más completa sobre QFT escrita por el Premio Nobel Steven Weinberg.", level: "Avanzado", color: "#9333ea" },
  { id: 8, title: "Quantum Computation and Quantum Information", author: "Nielsen & Chuang", year: 2000, category: "Computacion Cuantica", description: "La biblia de la computación cuántica. Algoritmos, circuitos, corrección de errores.", level: "Intermedio", color: "#0284c7" },
  { id: 9, title: "Programming Quantum Computers", author: "Johnston, Harrigan & Gimeno-Segovia", year: 2019, category: "Computacion Cuantica", description: "Guía práctica para programar computadoras cuánticas reales.", level: "Principiante", color: "#0d9488" },
  { id: 10, title: "Quantum Computing: An Applied Approach", author: "Jack D. Hidary", year: 2019, category: "Computacion Cuantica", description: "Enfoque aplicado con código Python usando Cirq y otros frameworks.", level: "Intermedio", color: "#16a34a" },
  { id: 11, title: "QED: The Strange Theory of Light and Matter", author: "Richard P. Feynman", year: 1985, category: "Historia y Filosofia", description: "Feynman explica la electrodinámica cuántica al público general.", level: "Principiante", color: "#ea580c" },
  { id: 12, title: "The Quantum World", author: "John Polkinghorne", year: 1984, category: "Historia y Filosofia", description: "Exploración filosófica y accesible del mundo cuántico.", level: "Principiante", color: "#db2777" },
  { id: 13, title: "The Road to Reality", author: "Roger Penrose", year: 2004, category: "Historia y Filosofia", description: "Recorrido exhaustivo por las matemáticas y la física del universo.", level: "Avanzado", color: "#65a30d" },
  { id: 14, title: "Mathematical Methods for Physics and Engineering", author: "Riley, Hobson & Bence", year: 2006, category: "Matematicas", description: "Compendio matemático esencial para físicos e ingenieros.", level: "Intermedio", color: "#6366f1" },
  { id: 15, title: "Linear Algebra Done Right", author: "Sheldon Axler", year: 2015, category: "Matematicas", description: "Álgebra lineal rigurosa desde la perspectiva del operador.", level: "Intermedio", color: "#8b5cf6" },
  { id: 16, title: "Geometry, Topology and Physics", author: "Mikio Nakahara", year: 2003, category: "Matematicas", description: "Geometría diferencial y topología para física moderna.", level: "Avanzado", color: "#0891b2" },
]

const FALLBACK_CATEGORIES = ["Computacion Cuantica", "Historia y Filosofia", "Matematicas", "Mecanica Cuantica", "Teoria Cuantica de Campos"]

export default function App() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [activeLevel, setActiveLevel] = useState('')
  const [selectedBook, setSelectedBook] = useState(null)
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchBooks()
  }, [debouncedSearch, activeCategory, activeLevel])

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories')
      if (!res.ok) throw new Error('API no disponible')
      const data = await res.json()
      setCategories(data.categories)
    } catch {
      setCategories(FALLBACK_CATEGORIES)
    }
  }

  const fetchBooks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (debouncedSearch) params.set('search', debouncedSearch)
      if (activeCategory) params.set('category', activeCategory)
      if (activeLevel) params.set('level', activeLevel)

      const res = await fetch(`/api/books?${params}`)
      if (!res.ok) throw new Error('API no disponible')
      const data = await res.json()
      setBooks(data.books)
    } catch {
      // Use fallback data with client-side filtering
      let filtered = FALLBACK_BOOKS
      if (activeCategory) filtered = filtered.filter(b => b.category === activeCategory)
      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase()
        filtered = filtered.filter(b =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
        )
      }
      if (activeLevel) filtered = filtered.filter(b => b.level === activeLevel)
      setBooks(filtered)
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, activeCategory, activeLevel])

  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <div className="filters-row">
            <CategoryFilter
              categories={categories}
              active={activeCategory}
              onChange={setActiveCategory}
            />
            <LevelFilter active={activeLevel} onChange={setActiveLevel} />
          </div>
        </div>
        <div className="results-info">
          {!loading && (
            <span className="results-count">
              {books.length} {books.length === 1 ? 'libro encontrado' : 'libros encontrados'}
            </span>
          )}
        </div>
        <BookGrid
          books={books}
          loading={loading}
          onSelect={setSelectedBook}
        />
      </main>
      <footer className="footer">
        <p>Quantum Library &copy; {new Date().getFullYear()} — Biblioteca de Mecánica Cuántica</p>
        <p className="footer-sub">API powered by <strong>Responder</strong> + <strong>Mangum</strong> · Frontend en <strong>React</strong></p>
      </footer>
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  )
}

function LevelFilter({ active, onChange }) {
  const levels = ['Principiante', 'Intermedio', 'Avanzado']
  return (
    <div className="level-filter">
      <button
        className={`level-btn ${active === '' ? 'active' : ''}`}
        onClick={() => onChange('')}
      >
        Todos los niveles
      </button>
      {levels.map(level => (
        <button
          key={level}
          className={`level-btn level-btn--${level.toLowerCase()} ${active === level ? 'active' : ''}`}
          onClick={() => onChange(level === active ? '' : level)}
        >
          {level}
        </button>
      ))}
    </div>
  )
}
