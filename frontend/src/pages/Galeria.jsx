
import React from "react";

const mascotas = [
  {
    archivo: "40 Memes That'll Have You Laughing.jpg",
    nombre: "Max",
    descripcion: "El perrito más divertido"
  },
  {
    archivo: "gato2.jpg",
    nombre: "Michi",
    descripcion: "Un gatito adorable"
  },
  {
    archivo: "cats 5122.jpg",
    nombre: "Luna",
    descripcion: "La reina de los bigotes"
  },
  {
    archivo: "descarga (1).jpg",
    nombre: "Rocky",
    descripcion: "Un amigo juguetón"
  },
  {
    archivo: "descarga (2).jpg",
    nombre: "Nala",
    descripcion: "Pequeña y curiosa"
  },
  {
    archivo: "descarga (3).jpg",
    nombre: "Toby",
    descripcion: "El compañero ideal"
  },
  {
    archivo: "descarga (4).jpg",
    nombre: "Milo",
    descripcion: "Experto en dormir"
  },
  {
    archivo: "descarga (5).jpg",
    nombre: "Firulais",
    descripcion: "Pura energía y alegría"
  },
  
  {
    archivo: "Para sayo teh oh.jpg",
    nombre: "Pelusa",
    descripcion: "La más consentida"
  },
  {
    archivo: "gato12.jpg",
    nombre: "Chispa",
    descripcion: "El michi más travieso"
  }
];

function Galeria() {
  return (
    <section className="galeria-pagina">

      <div className="galeria-encabezado">
        <span>MUNDO ANIMAL</span>
        <h2>Nuestra galería</h2>
        <p>Perros y gatos que llenan nuestros días de alegría.</p>
      </div>

      <div className="galeria-tablas">
        {mascotas.map((mascota, index) => (
          <article className="mascota-card" key={mascota.archivo}>

            <table className="tabla-foto">
              <tbody>
                <tr>
                  <td className="mascota-numero">
                    MASCOTA {String(index + 1).padStart(2, "0")}
                  </td>
                </tr>

                <tr>
                  <td className="mascota-imagen">
                    <img
                      src={`/imagenes/${encodeURIComponent(mascota.archivo)}`}
                      alt={mascota.nombre}
                      loading="lazy"
                    />
                  </td>
                </tr>

                <tr>
                  <td className="nombre-foto">
                    {mascota.nombre}
                  </td>
                </tr>

                <tr>
                  <td className="descripcion-foto">
                    {mascota.descripcion}
                  </td>
                </tr>
              </tbody>
            </table>

          </article>
        ))}
      </div>

    </section>
  );
}

export default Galeria;
