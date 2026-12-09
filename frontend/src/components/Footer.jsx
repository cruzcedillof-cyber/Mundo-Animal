
function Footer() {
  return (
    <footer className="footer-animal">
      <h2>🐾 Mundo Animal</h2>

      <p>
        Amor, cuidado y nuevas oportunidades
        para nuestros amigos animales.
      </p>

      <div className="footer-links">
        <a href="#inicio">Inicio</a>
        <a href="#adopcion">Adopciones</a>
        <a href="#servicios">Productos</a>
        <a href="#contacto">Contacto</a>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Mundo Animal.
        Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;
