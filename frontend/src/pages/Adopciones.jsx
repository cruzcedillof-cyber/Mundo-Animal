import TablaImagenes from "../components/TablaImagenes";

function Adopciones() {
  const mascotas = [
    {
      archivo: "perrito.jpg",
      nombre: "Perrito en adopción",
      descripcion: "Busca una familia que le dé cariño y protección."
    },
    {
      archivo: "gato12.jpg",
      nombre: "Gatito en adopción",
      descripcion: "Necesita un hogar seguro y lleno de amor."
    },
    {
      archivo: "cats 5122.jpg",
      nombre: "Gatito buscando hogar",
      descripcion: "Una oportunidad para encontrar una familia."
    },
    {
      archivo: "descarga (3).jpg",
      nombre: "Mascota en adopción",
      descripcion: "Adoptar es brindar una segunda oportunidad."
    }
  ];

  return (
    <section>
      <h1>Adopciones</h1>

      <p>
        En Mundo Animal apoyamos la adopción responsable. Cada mascota
        merece un hogar donde reciba cariño, atención y cuidados.
      </p>

      <h2>Conoce a las mascotas</h2>
      <TablaImagenes imagenes={mascotas} />

      <p>
        Si deseas adoptar, comunícate con nosotros desde el apartado
        de Contacto para recibir información.
      </p>
    </section>
  );
}

export default Adopciones;