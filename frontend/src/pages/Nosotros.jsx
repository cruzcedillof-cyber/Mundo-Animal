
function Nosotros() {
  const valores = [
    {
      icono: "💚",
      titulo: "Compromiso",
      texto: "Trabajamos para fomentar el cuidado responsable de los animales."
    },
    {
      icono: "🐾",
      titulo: "Respeto",
      texto: "Reconocemos que cada animal merece protección, atención y cariño."
    },
    {
      icono: "🌿",
      titulo: "Responsabilidad",
      texto: "Promovemos decisiones conscientes al adquirir o adoptar una mascota."
    },
    {
      icono: "🏡",
      titulo: "Amor por los animales",
      texto: "Nuestro propósito es contribuir a una vida digna para cada mascota."
    }
  ];

  return (
    <section className="nos-seccion">
      <div className="nos-hero">
        <span>CONOCE NUESTRA HISTORIA</span>
        <h2>Sobre nosotros</h2>
        <p>
          En Mundo Animal creemos que cada mascota merece
          una vida llena de cuidado, respeto y amor.
        </p>
      </div>

      <div className="nos-historia">
        <div>
          <span className="nos-numero">01</span>
          <h3>¿Quiénes somos?</h3>
          <p>
            Mundo Animal es un proyecto dedicado a ofrecer
            productos y servicios para el cuidado de las mascotas.
            Buscamos proporcionar información y alternativas
            que contribuyan a su bienestar.
          </p>
        </div>

        <div>
          <span className="nos-numero">02</span>
          <h3>Nuestro propósito</h3>
          <p>
            Queremos fomentar una cultura de respeto,
            protección y responsabilidad hacia los animales,
            apoyando a las familias en el cuidado de sus compañeros.
          </p>
        </div>
      </div>

      <div className="nos-valores">
        <h3>Los valores que nos representan</h3>

        <div className="nos-grid">
          {valores.map((valor) => (
            <article className="nos-card" key={valor.titulo}>
              <span>{valor.icono}</span>
              <h4>{valor.titulo}</h4>
              <p>{valor.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Nosotros;
