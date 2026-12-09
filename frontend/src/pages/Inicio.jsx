
import React from "react";

function Inicio() {
  return (
    <div className="inicio-pagina">

      <section className="inicio-portada">
        <div className="portada-texto">
          <span className="etiqueta-inicio">BIENVENIDOS A MUNDO ANIMAL</span>
          <h1>Un mundo lleno de amor por los animales</h1>
          <p>
            En Mundo Animal nos apasiona el cuidado y bienestar
            de perros y gatos. Conoce nuestros productos,
            servicios y compañeros peludos.
          </p>
          <a href="#conocenos" className="boton-inicio">
            Conócenos
          </a>
        </div>

        <div className="portada-imagen">
          <img
            src="/imagenes/descarga%20%281%29.jpg"
            alt="Mascota de Mundo Animal"
          />
        </div>
      </section>

      <section id="conocenos" className="inicio-conocenos">
        <div className="titulo-seccion">
          <span>AMOR Y CUIDADO</span>
          <h2>Nuestros amigos peludos</h2>
          <p>
            Cada mascota es especial y merece todo nuestro cariño.
          </p>
        </div>

        <div className="inicio-fotos">

          <article className="inicio-foto-card">
            <img
              src="/imagenes/40%20Memes%20That%27ll%20Have%20You%20Laughing.jpg"
              alt="Max"
            />
            <h3>Max</h3>
            <p>Un compañero lleno de alegría.</p>
          </article>

          <article className="inicio-foto-card">
            <img
              src="/imagenes/cats%205122.jpg"
              alt="Luna"
            />
            <h3>Luna</h3>
            <p>Una gatita adorable y curiosa.</p>
          </article>

          <article className="inicio-foto-card">
            <img
              src="/imagenes/descarga%20%285%29.jpg"
              alt="Firulais"
            />
            <h3>Firulais</h3>
            <p>Un amigo muy especial.</p>
          </article>

        </div>
      </section>

      <section className="inicio-mensaje">
        <h2>En Mundo Animal todos son importantes</h2>
        <p>
          Promovemos el respeto, la protección y el cuidado
          responsable de nuestros animales de compañía.
        </p>
      </section>

      <section className="video-seccion">
        <div className="titulo-seccion">
          <span>CONÓCENOS</span>
          <h2>Un video para compartir</h2>
          <p>Conoce más a través de nuestro video.</p>
        </div>

        <div className="video-marco">
          <iframe
            src="https://www.youtube.com/embed/Wj1U8bmLy8E"
            title="Video de Mundo Animal"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </section>

    </div>
  );
}

export default Inicio;
