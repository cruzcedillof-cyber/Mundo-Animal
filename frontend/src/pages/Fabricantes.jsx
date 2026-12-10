
import { useEffect, useState } from "react";
import "./Fabricantes.css";

const API = "https://mundo-animal-wnmk.onrender.com/api/fabricantes";

// PETICIONES AL SERVIDOR
async function peticion(url, opciones = {}) {
  const controlador = new AbortController();
  const tiempo = setTimeout(() => controlador.abort(), 90000);

  try {
    const respuesta = await fetch(url, {
      ...opciones,
      signal: controlador.signal,
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...opciones.headers
      }
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(
        datos.error || datos.mensaje || `Error HTTP ${respuesta.status}`
      );
    }

    return datos;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("El servidor tardó demasiado en responder. Intenta nuevamente.");
    }

    if (error instanceof TypeError) {
      throw new Error(
        "No se pudo conectar con Render. Revisa la conexión del servidor."
      );
    }

    throw error;
  } finally {
    clearTimeout(tiempo);
  }
}

function Fabricantes() {
  const vacio = {
    id: "",
    nombre: "",
    telefono: "",
    correo: "",
    direccion: ""
  };

  const [fabricantes, setFabricantes] = useState([]);
  const [formulario, setFormulario] = useState(vacio);
  const [busqueda, setBusqueda] = useState("");
  const [editando, setEditando] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");

  // CARGAR FABRICANTES
  const cargarFabricantes = async () => {
    setCargando(true);
    setErrorCarga("");

    try {
      const datos = await peticion(API);

      if (!Array.isArray(datos)) {
        throw new Error("El servidor no devolvió una lista de fabricantes.");
      }

      setFabricantes(datos);
    } catch (error) {
      console.error("Error al cargar fabricantes:", error);
      setErrorCarga(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarFabricantes();
  }, []);

  // CAMBIAR CAMPOS
  const cambiarCampo = (e) => {
    const { name, value } = e.target;

    setFormulario(anterior => ({
      ...anterior,
      [name]: value
    }));
  };

  // INSERTAR O ACTUALIZAR
  const insertar = async () => {
    if (
      !formulario.nombre.trim() ||
      !formulario.telefono.trim() ||
      !formulario.correo.trim() ||
      !formulario.direccion.trim()
    ) {
      alert("Completa todos los campos.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.correo.trim())
    ) {
      alert("Escribe un correo electrónico válido.");
      return;
    }

    try {
      const datos = {
        nombre: formulario.nombre.trim(),
        telefono: formulario.telefono.trim(),
        correo: formulario.correo.trim(),
        direccion: formulario.direccion.trim()
      };

      const url = editando
        ? `${API}/${formulario.id}`
        : API;

      await peticion(url, {
        method: editando ? "PUT" : "POST",
        body: JSON.stringify(datos)
      });

      alert(
        editando
          ? "Fabricante actualizado correctamente."
          : "Fabricante registrado correctamente."
      );

      limpiar();
      await cargarFabricantes();

    } catch (error) {
      console.error("Error al guardar:", error);
      alert("No se pudo guardar: " + error.message);
    }
  };

  // BUSCAR
  const buscar = () => {
    if (!busqueda.trim()) {
      alert("Escribe un nombre o ID para buscar.");
      return;
    }

    const texto = busqueda.trim().toLowerCase();

    const encontrado = fabricantes.find(f =>
      String(f.nombre || "").toLowerCase().includes(texto) ||
      String(f.id) === texto
    );

    if (!encontrado) {
      alert("No se encontró el fabricante.");
      return;
    }

    setFormulario({
      id: encontrado.id,
      nombre: encontrado.nombre || "",
      telefono: encontrado.telefono || "",
      correo: encontrado.correo || "",
      direccion: encontrado.direccion || ""
    });

    setEditando(true);
  };

  // MODIFICAR
  const modificar = () => {
    if (!formulario.id) {
      alert("Primero busca o selecciona un fabricante.");
      return;
    }

    setEditando(true);
    alert("Modifica los datos y presiona Guardar cambios.");
  };

  // ELIMINAR
  const eliminar = async (id) => {
    if (!window.confirm("¿Deseas eliminar este fabricante?")) {
      return;
    }

    try {
      await peticion(`${API}/${id}`, {
        method: "DELETE"
      });

      alert("Fabricante eliminado correctamente.");

      if (String(formulario.id) === String(id)) {
        limpiar();
      }

      await cargarFabricantes();

    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("No se pudo eliminar: " + error.message);
    }
  };

  // LIMPIAR
  const limpiar = () => {
    setFormulario(vacio);
    setBusqueda("");
    setEditando(false);
  };

  return (
    <section className="fabricantes-pagina">

      <header className="fabricantes-encabezado">
        <span>🐾 Mundo Animal</span>
        <h1>Administración de fabricantes</h1>
        <p>
          Registra y administra los proveedores de productos de la tienda.
        </p>
      </header>

      <div className="fabricantes-panel">
        <h2>Datos del fabricante</h2>

        <div className="fabricantes-formulario">

          <label>
            Nombre del fabricante
            <input
              name="nombre"
              value={formulario.nombre}
              onChange={cambiarCampo}
              placeholder="Nombre de la empresa"
            />
          </label>

          <label>
            Teléfono
            <input
              type="tel"
              name="telefono"
              value={formulario.telefono}
              onChange={cambiarCampo}
              placeholder="Número telefónico"
            />
          </label>

          <label>
            Correo electrónico
            <input
              type="email"
              name="correo"
              value={formulario.correo}
              onChange={cambiarCampo}
              placeholder="correo@empresa.com"
            />
          </label>

          <label>
            Dirección
            <input
              name="direccion"
              value={formulario.direccion}
              onChange={cambiarCampo}
              placeholder="Dirección del fabricante"
            />
          </label>

        </div>

        <div className="fabricantes-busqueda">
          <input
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") buscar();
            }}
            placeholder="Buscar por nombre o ID..."
          />

          <button className="fab-buscar" onClick={buscar}>
            Buscar
          </button>
        </div>

        <div className="fabricantes-botones">
          <button className="fab-insertar" onClick={insertar}>
            {editando ? "Guardar cambios" : "Insertar"}
          </button>

          <button className="fab-modificar" onClick={modificar}>
            Modificar
          </button>

          <button className="fab-limpiar" onClick={limpiar}>
            Limpiar
          </button>
        </div>
      </div>

      <div className="fabricantes-tabla-panel">
        <h2>Registro de fabricantes</h2>

        <p>
          Fabricantes registrados: {fabricantes.length}
        </p>

        {errorCarga && (
          <div className="fabricantes-error">
            <p>{errorCarga}</p>
            <button onClick={cargarFabricantes}>
              Volver a intentar
            </button>
          </div>
        )}

        <div className="fabricantes-tabla-scroll">
          <table className="fabricantes-tabla">

            <thead>
              <tr>
                <th>ID</th>
                <th>Fabricante</th>
                <th>Teléfono</th>
                <th>Correo</th>
                <th>Dirección</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan="6">
                    Conectando con el servidor...
                  </td>
                </tr>
              ) : fabricantes.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    {errorCarga
                      ? "No se pudieron consultar los registros."
                      : "Todavía no hay fabricantes registrados."}
                  </td>
                </tr>
              ) : (
                fabricantes.map(f => (
                  <tr key={f.id}>
                    <td>{f.id}</td>
                    <td>{f.nombre}</td>
                    <td>{f.telefono}</td>
                    <td>{f.correo}</td>
                    <td>{f.direccion}</td>

                    <td>
                      <button
                        className="fab-editar"
                        onClick={() => {
                          setFormulario({
                            id: f.id,
                            nombre: f.nombre || "",
                            telefono: f.telefono || "",
                            correo: f.correo || "",
                            direccion: f.direccion || ""
                          });

                          setEditando(true);
                        }}
                      >
                        Editar
                      </button>

                      <button
                        className="fab-eliminar"
                        onClick={() => eliminar(f.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </div>

    </section>
  );
}

export default Fabricantes;
