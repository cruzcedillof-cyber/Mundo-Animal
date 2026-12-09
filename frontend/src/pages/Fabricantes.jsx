
import { useEffect, useState } from "react";
import "./Fabricantes.css";

const API = "http://localhost:3000/api/fabricantes";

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

  // CONSULTAR FABRICANTES DESDE MYSQL
  const cargarFabricantes = async () => {
    try {
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No se pudieron consultar los fabricantes");
      }

      const datos = await respuesta.json();
      setFabricantes(datos);
    } catch (error) {
      console.error("Error:", error);
      alert("No se pudieron cargar los fabricantes. Revisa el servidor.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarFabricantes();
  }, []);

  const cambiarCampo = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  // INSERTAR O MODIFICAR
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

    try {
      const datos = {
        nombre: formulario.nombre,
        telefono: formulario.telefono,
        correo: formulario.correo,
        direccion: formulario.direccion
      };

      const url = editando
        ? `${API}/${formulario.id}`
        : API;

      const respuesta = await fetch(url, {
        method: editando ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || resultado.mensaje || "Error al guardar");
      }

      alert(editando
        ? "Fabricante actualizado correctamente en MySQL."
        : "Fabricante insertado correctamente en MySQL."
      );

      await cargarFabricantes();
      limpiar();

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

    const encontrado = fabricantes.find(f =>
      f.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      String(f.id) === busqueda.trim()
    );

    if (!encontrado) {
      alert("No se encontró el fabricante.");
      return;
    }

    setFormulario({ ...encontrado });
    setEditando(true);
  };

  // MODIFICAR
  const modificar = () => {
    if (!formulario.id) {
      alert("Selecciona un fabricante de la tabla o búscalo primero.");
      return;
    }

    setEditando(true);
    alert("Modifica los datos y presiona Guardar cambios.");
  };

  // ELIMINAR DESDE MYSQL
  const eliminar = async (id) => {
    if (!window.confirm("¿Deseas eliminar este fabricante?")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo eliminar");
      }

      alert("Fabricante eliminado correctamente de MySQL.");

      await cargarFabricantes();

      if (Number(formulario.id) === Number(id)) {
        limpiar();
      }

    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("Error al eliminar: " + error.message);
    }
  };

  // LIMPIAR FORMULARIO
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
        <p>Registra y administra los proveedores de productos de la tienda.</p>
      </header>

      <div className="fabricantes-panel">
        <h2>Datos del fabricante</h2>

        <div className="fabricantes-formulario">
          <label>Nombre del fabricante
            <input
              name="nombre"
              value={formulario.nombre}
              onChange={cambiarCampo}
              placeholder="Nombre de la empresa"
            />
          </label>

          <label>Teléfono
            <input
              name="telefono"
              value={formulario.telefono}
              onChange={cambiarCampo}
              placeholder="Número telefónico"
            />
          </label>

          <label>Correo electrónico
            <input
              type="email"
              name="correo"
              value={formulario.correo}
              onChange={cambiarCampo}
              placeholder="correo@empresa.com"
            />
          </label>

          <label>Dirección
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
            onChange={(e) => setBusqueda(e.target.value)}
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

        <p>Fabricantes registrados: {fabricantes.length}</p>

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
                  <td colSpan="6">Cargando fabricantes...</td>
                </tr>
              ) : fabricantes.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    Todavía no hay fabricantes registrados.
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
                          setFormulario({ ...f });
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
