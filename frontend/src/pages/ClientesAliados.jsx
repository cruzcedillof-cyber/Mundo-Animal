
function ClientesAliados() {
  const clientes = [
    {
      icono: "🐶",
      titulo: "Familias",
      texto: "Personas que buscan productos y servicios para brindar una mejor calidad de vida a sus mascotas."
    },
    {
      icono: "🐱",
      titulo: "Dueños de mascotas",
      texto: "Personas comprometidas con la alimentación, higiene, salud y bienestar de sus animales."
    },
    {
      icono: "💚",
      titulo: "Amantes de los animales",
      texto: "Personas que comparten nuestro interés por el respeto y la protección animal."
    }
  ];

  const aliados = [
    {
      icono: "🏪",
      titulo: "Fabricantes",
      texto: "Proveedores que ofrecen productos útiles y de calidad para las mascotas."
    },
    {
      icono: "🤝",
      titulo: "Organizaciones",
      texto: "Grupos que promueven el cuidado y la protección de los animales."
    },
    {
      icono: "🏡",
      titulo: "Colaboradores",
      texto: "Personas que apoyan las iniciativas de adopción y cuidado responsable."
    }
  ];

  return (
    <section className="ca-seccion">
      <header className="ca-hero">
        <span>COMUNIDAD MUNDO ANIMAL</span>
        <h2>Clientes y aliados</h2>
        <p>
          Crecemos gracias a las personas que comparten
          nuestro compromiso con el bienestar animal.
        </p>
      </header>

      <div className="ca-intro">
        <h3>Nuestra comunidad</h3>
        <p>
          En Mundo Animal valoramos a cada cliente y aliado.
          Juntos podemos construir un entorno donde las mascotas
          reciban atención, respeto y cariño.
        </p>
      </div>

      <div className="ca-bloque">
        <h3>🐾 Nuestros clientes</h3>
        <div className="ca-grid">
          {clientes.map((item) => (
            <article className="ca-card" key={item.titulo}>
              <div className="ca-icono">{item.icono}</div>
              <h4>{item.titulo}</h4>
              <p>{item.texto}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="ca-bloque">
        <h3>🌿 Nuestros aliados</h3>
        <div className="ca-grid">
          {aliados.map((item) => (
            <article className="ca-card" key={item.titulo}>
              <div className="ca-icono">{item.icono}</div>
              <h4>{item.titulo}</h4>
              <p>{item.texto}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="ca-final">
        <h3>¡Construyamos juntos una comunidad responsable!</h3>
        <p>El respeto y el amor por los animales nos unen.</p>
      </div>
    </section>
  );
}

export default ClientesAliados;
