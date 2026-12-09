
import TablaImagenes from "../components/TablaImagenes";

function MisionVision() {
  const imagenes = [
    {
      archivo: "perrito.jpg",
      nombre: "Cuidado animal",
      descripcion: "Promovemos el respeto y el bienestar de las mascotas."
    },
    {
      archivo: "gato2.jpg",
      nombre: "Amor y protección",
      descripcion: "Fomentamos el cuidado responsable de perros y gatos."
    }
  ];

  return (
    <section className="mv-seccion">

      {/* ENCABEZADO */}
      <header className="mv-encabezado">
        <span className="mv-etiqueta">NUESTRO PROPÓSITO</span>
        <h1>Misión y Visión</h1>
        <p>
          Conoce los principios que guían nuestro trabajo
          y nuestro compromiso con el bienestar animal.
        </p>
      </header>

      {/* MISIÓN Y VISIÓN */}
      <div className="mv-tarjetas">

        <article className="mv-tarjeta">
          <div className="mv-icono">🎯</div>
          <span className="mv-numero">01</span>
          <h2>Nuestra misión</h2>

          <p>
            En Mundo Animal buscamos ofrecer productos y servicios
            de calidad para las mascotas, promoviendo su salud,
            bienestar y felicidad. Trabajamos para orientar a sus
            dueños sobre el cuidado responsable y brindar atención
            con compromiso y cariño.
          </p>

          <div className="mv-linea"></div>
          <strong>Comprometidos con el presente.</strong>
        </article>

        <article className="mv-tarjeta">
          <div className="mv-icono">🌎</div>
          <span className="mv-numero">02</span>
          <h2>Nuestra visión</h2>

          <p>
            Ser una empresa reconocida por su compromiso con los
            animales, destacando por la calidad de nuestros
            productos, la atención a nuestros clientes y el apoyo
            a la adopción responsable.
          </p>

          <div className="mv-linea"></div>
          <strong>Construyendo un mejor futuro.</strong>
        </article>

      </div>

      {/* COMPROMISO */}
      <div className="mv-compromiso">
        <div className="mv-compromiso-titulo">
          <span>🐾</span>
          <div>
            <h2>Compromiso con las mascotas</h2>
            <p>
              Nuestro compromiso es promover una cultura de respeto,
              protección y cuidado responsable.
            </p>
          </div>
        </div>

        <div className="mv-valores">
          <div>
            <span>💚</span>
            <h3>Bienestar</h3>
            <p>Buscamos mejorar la calidad de vida de los animales.</p>
          </div>

          <div>
            <span>🐶</span>
            <h3>Protección</h3>
            <p>Promovemos el respeto y la atención de cada mascota.</p>
          </div>

          <div>
            <span>🏡</span>
            <h3>Responsabilidad</h3>
            <p>Fomentamos el cuidado y la adopción responsable.</p>
          </div>
        </div>
      </div>

      {/* IMÁGENES ORIGINALES */}
      <div className="mv-galeria">
        <div className="mv-galeria-encabezado">
          <span>NUESTRO AMOR POR LOS ANIMALES</span>
          <h2>Pequeñas acciones, grandes cambios</h2>
          <p>
            Cada mascota merece cariño, protección y una vida digna.
          </p>
        </div>

        <TablaImagenes imagenes={imagenes} />
      </div>

    </section>
  );
}

export default MisionVision;
