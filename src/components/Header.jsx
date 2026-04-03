import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-logo">
          <span className="logo-icon" aria-hidden="true">⚛</span>
          <div>
            <h1 className="logo-title">Quantum Library</h1>
            <p className="logo-subtitle">Biblioteca de Mecánica Cuántica</p>
          </div>
        </div>
        <nav className="header-nav">
          <a href="https://es.wikipedia.org/wiki/Mec%C3%A1nica_cu%C3%A1ntica" target="_blank" rel="noopener noreferrer">Wikipedia</a>
          <a href="https://arxiv.org/list/quant-ph/recent" target="_blank" rel="noopener noreferrer">arXiv</a>
        </nav>
      </div>
      <div className="header-banner">
        <p>
          Explora los textos más importantes de física cuántica, teoría de campos y computación cuántica
        </p>
      </div>
    </header>
  )
}
