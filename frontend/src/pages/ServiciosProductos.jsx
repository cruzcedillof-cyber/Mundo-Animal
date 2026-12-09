

function ServiciosProductos() {
  const servicios = [
    {
      nombre: "Alimentación",
      descripcion: "Alimentos para apoyar la nutrición de perros y gatos.",
      imagen: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=85"
    },
    {
      nombre: "Accesorios",
      descripcion: "Collares, correas, camas y accesorios para mascotas.",
      imagen: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=700&q=85"
    },
    {
      nombre: "Juguetes",
      descripcion: "Artículos para el juego y entretenimiento.",
      imagen: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=85"
    }
  ];

  const beneficios = [
    {
      icono: "🐾",
      titulo: "Orientación de cuidados",
      descripcion: "Información sobre alimentación, higiene y bienestar animal."
    },
    {
      icono: "🏡",
      titulo: "Adopción responsable",
      descripcion: "Orientación para integrar una mascota a tu familia."
    }
  ];

  return (
    <section className="servicios-section">

      <div className="servicios-encabezado">
        <span className="servicios-etiqueta">MUNDO ANIMAL</span>
        <h2>Servicios y productos</h2>
        <p>
          Todo lo que necesitas para brindar amor,
          cuidado y bienestar a tus mascotas.
        </p>
      </div>

      <div className="servicios-grid">
        {servicios.map((servicio) => (
          <article className="servicio-item" key={servicio.nombre}>

            <div className="servicio-imagen">
              <img
                src={servicio.imagen}
                alt={servicio.nombre}
              />
            </div>

            <div className="servicio-contenido">
              <h3>{servicio.nombre}</h3>
              <p>{servicio.descripcion}</p>
            </div>

          </article>
        ))}
      </div>

      <div className="servicios-beneficios">
        <h2>También te ofrecemos</h2>

        <div className="beneficios-grid">
          {beneficios.map((beneficio) => (
            <article className="beneficio-card" key={beneficio.titulo}>
              <span>{beneficio.icono}</span>
              <div>
                <h3>{beneficio.titulo}</h3>
                <p>{beneficio.descripcion}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
}

export default ServiciosProductos;
