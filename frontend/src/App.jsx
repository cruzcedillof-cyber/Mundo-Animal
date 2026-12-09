

import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Nosotros from "./pages/Nosotros";
import MisionVision from "./pages/MisionVision";
import ServiciosProductos from "./pages/ServiciosProductos";
import ClientesAliados from "./pages/ClientesAliados";
import Galeria from "./pages/Galeria";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/Contacto";
import RedesSociales from "./pages/RedesSociales";
import Privacidad from "./pages/Privacidad";
import Productos from "./pages/Productos";
import Adopciones from "./pages/Adopciones";
import Fabricantes from "./pages/Fabricantes";
import Articulos from "./pages/Articulos";

import "./App.css";

function App() {
  const [paginaActual, setPaginaActual] = useState("inicio");

  const paginas = {
    inicio: <Inicio />,
    nosotros: <Nosotros />,
    mision: <MisionVision />,
    servicios: <ServiciosProductos />,
    aliados: <ClientesAliados />,
    galeria: <Galeria />,
    testimonios: <Testimonios />,
    contacto: <Contacto />,
    redes: <RedesSociales />,
    privacidad: <Privacidad />,
    productos: <Productos />,
    adopcion: <Adopciones />,
    fabricantes: <Fabricantes />,
    articulos: <Articulos />
  };

  return (
    <div className="app-animal">
      <Header
        paginaActual={paginaActual}
        onNavigate={setPaginaActual}
      />

      <main className="contenido-principal">
        <div key={paginaActual} className="pagina-animada">
          {paginas[paginaActual]}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
