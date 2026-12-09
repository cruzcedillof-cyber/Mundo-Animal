
import { useState } from "react";

function Contacto() {
  const datosIniciales = {
    nombre: "",
    correo: "",
    telefono: "",
    asunto: "",
    mensaje: ""
  };

  const [datos, setDatos] = useState(datosIniciales);
  const [enviando, setEnviando] = useState(false);
  const [estado, setEstado] = useState("");

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setDatos({
      ...datos,
      [name]: value
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();

    setEnviando(true);
    setEstado("");

    try {
      const respuesta = await fetch(
        "https://formspree.io/f/mzegzokk",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(datos)
        }
      );

      const resultado = await respuesta.json();

      if (respuesta.ok) {
        setDatos(datosIniciales);
        e.target.reset();
        setEstado("¡Tu mensaje se envió correctamente! Gracias por contactar a Mundo Animal.");
      } else {
        setEstado(
          resultado.errors
            ? resultado.errors.map(error => error.message).join(", ")
            : "No se pudo enviar el mensaje. Intenta nuevamente."
        );
      }

    } catch (error) {
      setEstado("Error de conexión. Verifica tu internet e intenta nuevamente.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="contacto-seccion">

      <div className="contacto-encabezado">
        <span>ESTAMOS PARA AYUDARTE</span>
        <h2>Contáctanos</h2>
        <p>
          En Mundo Animal nos interesa conocer tus dudas,
          comentarios y sugerencias.
        </p>
      </div>

      <div className="contacto-contenedor">

        <div className="contacto-informacion">
          <h3>¡Hablemos!</h3>

          <p>
            Si necesitas información sobre nuestros productos,
            servicios o adopciones, escríbenos.
          </p>

          <div className="contacto-dato">
            <span>🐾</span>
            <div>
              <strong>Mundo Animal</strong>
              <p>Cuidado y bienestar para tus mascotas.</p>
            </div>
          </div>

          <div className="contacto-dato">
            <span>💚</span>
            <div>
              <strong>Atención</strong>
              <p>Estamos para atender tus consultas.</p>
            </div>
          </div>
        </div>

        <form className="contacto-formulario" onSubmit={manejarEnvio}>

          <h3>Envíanos un mensaje</h3>

          <div className="contacto-campos">

            <div className="campo-contacto">
              <label>Nombre completo</label>
              <input
                type="text"
                name="nombre"
                placeholder="Escribe tu nombre"
                value={datos.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="campo-contacto">
              <label>Correo electrónico</label>
              <input
                type="email"
                name="correo"
                placeholder="ejemplo@gmail.com"
                value={datos.correo}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="campo-contacto">
              <label>Teléfono</label>
              <input
                type="tel"
                name="telefono"
                placeholder="Tu número de teléfono"
                value={datos.telefono}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="campo-contacto">
              <label>Asunto</label>
              <input
                type="text"
                name="asunto"
                placeholder="Motivo de tu mensaje"
                value={datos.asunto}
                onChange={manejarCambio}
                required
              />
            </div>

          </div>

          <div className="campo-contacto">
            <label>Mensaje</label>
            <textarea
              name="mensaje"
              placeholder="Escribe tu mensaje aquí..."
              rows="5"
              value={datos.mensaje}
              onChange={manejarCambio}
              required
            />
          </div>

          <button
            type="submit"
            className="boton-contacto"
            disabled={enviando}
          >
            {enviando ? "Enviando..." : "Enviar mensaje"}
          </button>

          {estado && (
            <p
              className="contacto-estado"
              role="status"
              aria-live="polite"
            >
              {estado}
            </p>
          )}

        </form>

      </div>
    </section>
  );
}

export default Contacto;
