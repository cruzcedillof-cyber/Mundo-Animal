
function Privacidad() {
  const apartados = [
    {
      numero: "01",
      titulo: "Información que recopilamos",
      texto: "Podemos solicitar datos como nombre, correo electrónico y teléfono cuando una persona utiliza nuestros formularios de contacto."
    },
    {
      numero: "02",
      titulo: "Uso de la información",
      texto: "Los datos proporcionados se utilizan para atender consultas, responder mensajes y mantener comunicación relacionada con nuestros servicios."
    },
    {
      numero: "03",
      titulo: "Protección de datos",
      texto: "Buscamos mantener la información personal protegida y evitar su uso o divulgación no autorizada."
    },
    {
      numero: "04",
      titulo: "Compartición de información",
      texto: "No ofrecemos los datos personales para fines comerciales. Cuando se utilizan servicios externos para recibir formularios, el tratamiento también puede depender de las políticas de dichos proveedores."
    },
    {
      numero: "05",
      titulo: "Derechos de los usuarios",
      texto: "Los titulares pueden solicitar información sobre sus datos y ejercer los derechos de acceso, rectificación, cancelación y oposición conforme a la legislación aplicable."
    },
    {
      numero: "06",
      titulo: "Actualizaciones",
      texto: "Este aviso puede modificarse cuando sea necesario. Las actualizaciones deberán publicarse en esta misma sección."
    }
  ];

  return (
    <section className="priv-seccion">
      <header className="priv-hero">
        <span>TRANSPARENCIA Y CONFIANZA</span>
        <h2>Aviso de privacidad</h2>
        <p>
          En Mundo Animal respetamos la privacidad
          y procuramos proteger tus datos personales.
        </p>
      </header>

      <div className="priv-intro">
        <span>🔒</span>
        <div>
          <h3>Tu información es importante</h3>
          <p>
            Este aviso explica de manera general cómo se
            recopilan y utilizan los datos personales
            proporcionados mediante nuestro sitio web.
          </p>
        </div>
      </div>

      <div className="priv-lista">
        {apartados.map((item) => (
          <article className="priv-item" key={item.numero}>
            <span className="priv-numero">{item.numero}</span>
            <div>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="priv-final">
        <h3>Mundo Animal</h3>
        <p>Gracias por confiar en nosotros.</p>
      </div>
    </section>
  );
}

export default Privacidad;
