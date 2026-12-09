
function Testimonios() {
  const testimonios = [
    {
      nombre: "María González",
      mascota: "Dueña de un perro",
      comentario: "Me gusta la información que ofrece Mundo Animal para cuidar mejor a nuestras mascotas.",
      inicial: "M"
    },
    {
      nombre: "Carlos Hernández",
      mascota: "Dueño de un gato",
      comentario: "Es importante encontrar un espacio que promueva el respeto y la protección de los animales.",
      inicial: "C"
    },
    {
      nombre: "Ana Martínez",
      mascota: "Amante de los animales",
      comentario: "Me parece una excelente iniciativa para fomentar la adopción responsable.",
      inicial: "A"
    }
  ];

  return (
    <section className="test-seccion">
      <header className="test-hero">
        <span>EXPERIENCIAS Y OPINIONES</span>
        <h2>Testimonios</h2>
        <p>
          Las experiencias de nuestra comunidad son importantes
          para seguir promoviendo el bienestar animal.
        </p>
      </header>

      <div className="test-grid">
        {testimonios.map((item) => (
          <article className="test-card" key={item.nombre}>
            <div className="test-comillas">“</div>

            <div className="test-estrellas" aria-label="Testimonio">
              ♥ ♥ ♥
            </div>

            <p>{item.comentario}</p>

            <div className="test-persona">
              <div className="test-avatar">{item.inicial}</div>
              <div>
                <h3>{item.nombre}</h3>
                <span>{item.mascota}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="test-final">
        <span>🐾</span>
        <h3>Gracias por formar parte de Mundo Animal</h3>
        <p>Seguimos trabajando por el cuidado y respeto de todos los animales.</p>
      </div>
    </section>
  );
}

export default Testimonios;
