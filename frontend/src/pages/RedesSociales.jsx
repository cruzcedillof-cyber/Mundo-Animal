
import "./RedesSociales.css";

const redes = [
  {
    nombre: "Facebook",
    icono: "📘",
    descripcion: "Conoce nuestras novedades, publicaciones y actividades.",
    url: "https://www.facebook.com/",
    clase: "facebook"
  },
  {
    nombre: "Instagram",
    icono: "📸",
    descripcion: "Descubre fotografías de mascotas, productos y adopciones.",
    url: "https://www.instagram.com/",
    clase: "instagram"
  },
  {
    nombre: "TikTok",
    icono: "🎵",
    descripcion: "Disfruta videos, consejos y contenido divertido.",
    url: "https://www.tiktok.com/",
    clase: "tiktok"
  },
  {
    nombre: "YouTube",
    icono: "▶️",
    descripcion: "Encuentra videos sobre cuidado y bienestar animal.",
    url: "https://www.youtube.com/",
    clase: "youtube"
  },
  {
    nombre: "WhatsApp",
    icono: "💬",
    descripcion: "Comunícate con nosotros para resolver tus dudas.",
    url: "https://www.whatsapp.com/",
    clase: "whatsapp"
  }
];

function RedesSociales() {
  return (
    <section className="redes-pagina">
      <div className="redes-encabezado">
        <span className="redes-etiqueta">MUNDO ANIMAL</span>
        <h1>Conecta con nosotros</h1>
        <p>
          Síguenos en nuestras redes sociales para conocer novedades,
          productos y actividades relacionadas con nuestros amigos animales.
        </p>
      </div>

      <div className="redes-contenedor">
        {redes.map((red) => (
          <article className="red-social-card" key={red.nombre}>
            <div className={`red-social-icono ${red.clase}`}>
              {red.icono}
            </div>

            <div className="red-social-informacion">
              <h2>{red.nombre}</h2>
              <p>{red.descripcion}</p>
            </div>

            <a
              className={`red-social-enlace ${red.clase}`}
              href={red.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visitar {red.nombre}
              <span> ↗</span>
            </a>
          </article>
        ))}
      </div>

      <p className="redes-pie">
        ¡Gracias por formar parte de la familia Mundo Animal! 🐾
      </p>
    </section>
  );
}

export default RedesSociales;
