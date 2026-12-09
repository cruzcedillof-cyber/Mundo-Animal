
import TablaImagenes from "../components/TablaImagenes";

function Productos() {
  const productos = [
    {
      archivo: "Luxury gifts for pets 2025.jpg",
      nombre: "Collar Patitas de Lujo 🐾",
      descripcion: "Un accesorio elegante para tu mejor amigo."
    },
    {
      archivo: "Found it at Wayfair - Snoozzy Mod Chic Daydreamer Bed.jpg",
      nombre: "Camita Nube ☁️",
      descripcion: "Una cama suave y cómoda para descansar."
    },
    {
      archivo: "descarga (1).jpg",
      nombre: "Toby 🐶",
      descripcion: "Un perrito alegre y lleno de energía."
    },
    {
      archivo: "descarga (2).jpg",
      nombre: "Chispa 🐕",
      descripcion: "Pequeño, travieso y muy cariñoso."
    }
  ];

  return (
    <section>
      <h1>Nuestros productos</h1>

      <p>
        En Mundo Animal contamos con diferentes artículos para apoyar
        el cuidado, la alimentación, la higiene y el entretenimiento
        de las mascotas.
      </p>

      <TablaImagenes imagenes={productos} />
    </section>
  );
}

export default Productos;
