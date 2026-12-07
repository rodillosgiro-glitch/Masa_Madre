import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-overlay">
        <div className="header-content">
          <div className="header-top">
            <div className="sena-card">
              <div className="sena-card-texto">
                <p className="sena-card-titulo">Servicio Nacional de Aprendizaje</p>
                <p className="sena-card-subtitulo">Centro de Desarrollo Industrial, Empresarial y Campesino (CDIEC) — Soacha, Cundinamarca</p>
              </div>
              <div className="sena-card-logo">
                <img src="/image/logosena-blanco.png" alt="SENA" />
              </div>
            </div>

            <div className="year-badge">
              <div className="year">2026</div>
              <div className="location">Soacha - Cundinamarca</div>
            </div>
          </div>

          <div className="main-content">

            <div className="title-section">
              <div className="special-label">ESPECIAL</div>
              <h1 className="main-title">
                <span className="title-masa">MASA</span>
                <span className="title-madre">MADRE</span>
              </h1>
              <p className="subtitle">Transferencia tecnológica para fortalecer la panificación artesanal con masa madre en panaderías populares y rurales de Colombia.</p>
              <div className="topics">
                <h2 className="topic-title">¿QUÉ ES LA MASA MADRE?</h2>
                <p className="topic-item">RECETAS<br />TRADICIONALES</p>
              </div>
            </div>
          </div>

          <div className="logo-container">
            <img src="/image/logoSena1.png" alt="SENA Logo" className="sena-logo" />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
