
function Header({ paginaActual, onNavigate }) {
  const enlaces = [
    ["Inicio", "inicio"],
    ["Sobre nosotros", "nosotros"],
    ["Misión y visión", "mision"],
    ["Servicios y productos", "servicios"],
    ["Clientes y aliados", "aliados"],
    ["Galería", "galeria"],
    ["Testimonios", "testimonios"],
    ["Contacto", "contacto"],
    ["Redes sociales", "redes"],
    ["Aviso de privacidad", "privacidad"]
  ];

  return (
    <header className="site-header">

      {/* LOGO DE MUNDO ANIMAL */}
      <div className="header-superior">
        <div className="brand">
          <span className="brand-huellita">🐾</span>

          <h1>MUNDO ANIMAL</h1>

          <p>
            Amor, cuidado y bienestar para tus mascotas
          </p>

          <span className="brand-linea"></span>
        </div>
      </div>

      {/* MENÚ PRINCIPAL */}
      <nav className="main-nav">

        {enlaces.map(([nombre, clave]) => (
          <button
            key={clave}
            type="button"
            className={paginaActual === clave ? "active" : ""}
            onClick={() => onNavigate(clave)}
          >
            {nombre}
          </button>
        ))}

        {/* ADMINISTRACIÓN */}
        <div className="nav-dropdown">

          <button
            type="button"
            className={
              ["fabricantes", "articulos"].includes(paginaActual)
                ? "active"
                : ""
            }
          >
            Administración
            <span className="flecha-menu">⌄</span>
          </button>

          <div className="nav-dropdown-content">

            <button
              type="button"
              onClick={() => onNavigate("fabricantes")}
            >
              Fabricantes
            </button>

            <button
              type="button"
              onClick={() => onNavigate("articulos")}
            >
              Artículos
            </button>

          </div>
        </div>

      </nav>
    </header>
  );
}

export default Header;
