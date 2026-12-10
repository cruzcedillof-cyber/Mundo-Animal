


import { useEffect, useState } from "react";
import "./Articulos.css";

const API_ARTICULOS = "https://mundo-animal-wnmk.onrender.com/api/articulos";
const API_FABRICANTES = "https://mundo-animal-wnmk.onrender.com/api/fabricantes";

function Articulos() {
  const formularioVacio = {
    id: "",
    nombre: "",
    descripcion: "",
    precio: "",
    existencia: "",
    fabricante_id: ""
  };

  const [articulos, setArticulos] = useState([]);
  const [fabricantes, setFabricantes] = useState([]);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [busqueda, setBusqueda] = useState("");
  const [editando, setEditando] = useState(false);
  const [cargando, setCargando] = useState(true);

  // CARGAR ARTICULOS Y FABRICANTES DESDE MYSQL
  const cargarDatos = async () => {
    try {
      const [resArticulos, resFabricantes] = await Promise.all([
        fetch(API_ARTICULOS),
        fetch(API_FABRICANTES)
      ]);

      if (!resArticulos.ok || !resFabricantes.ok) {
        throw new Error("No se pudieron cargar los datos.");
      }

      const datosArticulos = await resArticulos.json();
      const datosFabricantes = await resFabricantes.json();

      setArticulos(datosArticulos);
      setFabricantes(datosFabricantes);

    } catch (error) {
      console.error("Error al cargar:", error);
      alert("No se pudieron cargar los artículos o fabricantes.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const cambiarCampo = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  // INSERTAR O MODIFICAR ARTICULO
  const insertar = async () => {
    if (
      !formulario.nombre.trim() ||
      formulario.precio === "" ||
      formulario.existencia === "" ||
      !formulario.fabricante_id
    ) {
      alert("Completa nombre, precio, existencia y fabricante.");
      return;
    }

    if (
      Number(formulario.precio) < 0 ||
      Number(formulario.existencia) < 0
    ) {
      alert("El precio y la existencia no pueden ser negativos.");
      return;
    }

    try {
      const datos = {
        nombre: formulario.nombre,
        descripcion: formulario.descripcion,
        precio: Number(formulario.precio),
        existencia: Number(formulario.existencia),
        fabricante_id: Number(formulario.fabricante_id)
      };

      const url = editando
        ? `${API_ARTICULOS}/${formulario.id}`
        : API_ARTICULOS;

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

      alert(
        editando
          ? "Artículo actualizado correctamente en MySQL."
          : "Artículo insertado correctamente en MySQL."
      );

      await cargarDatos();
      limpiar();

    } catch (error) {
      console.error("Error al guardar:", error);
      alert("No se pudo guardar el artículo: " + error.message);
    }
  };

  // BUSCAR ARTICULO
  const buscar = () => {
    if (!busqueda.trim()) {
      alert("Escribe un nombre o ID para buscar.");
      return;
    }

    const encontrado = articulos.find(a =>
      a.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      String(a.id) === busqueda.trim()
    );

    if (!encontrado) {
      alert("No se encontró el artículo.");
      return;
    }

    setFormulario({
      id: encontrado.id,
      nombre: encontrado.nombre,
      descripcion: encontrado.descripcion || "",
      precio: encontrado.precio,
      existencia: encontrado.existencia,
      fabricante_id: encontrado.fabricante_id
    });

    setEditando(true);
  };

  // MODIFICAR
  const modificar = () => {
    if (!formulario.id) {
      alert("Primero selecciona un artículo de la tabla o búscalo.");
      return;
    }

    setEditando(true);
    alert("Modifica los datos y presiona Guardar cambios.");
  };

  // ELIMINAR DESDE MYSQL
  const eliminar = async (id) => {
    if (!window.confirm("¿Deseas eliminar este artículo?")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API_ARTICULOS}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo eliminar");
      }

      alert("Artículo eliminado correctamente de MySQL.");

      await cargarDatos();

      if (Number(formulario.id) === Number(id)) {
        limpiar();
      }

    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("Error al eliminar: " + error.message);
    }
  };

  const limpiar = () => {
    setFormulario(formularioVacio);
    setBusqueda("");
    setEditando(false);
  };

  return (
    <section className="articulos-pagina">
      <div className="articulos-encabezado">
        <span>🐾 Mundo Animal</span>
        <h1>Administración de artículos</h1>
        <p>Controla los productos, precios y existencias de la tienda.</p>
      </div>

      <div className="articulos-panel">
        <h2>Datos del artículo</h2>

        <div className="articulos-formulario">
          <label>Nombre del artículo
            <input
              name="nombre"
              value={formulario.nombre}
              onChange={cambiarCampo}
              placeholder="Nombre del producto"
            />
          </label>

          <label>Precio
            <input
              type="number"
              min="0"
              step="0.01"
              name="precio"
              value={formulario.precio}
              onChange={cambiarCampo}
              placeholder="0.00"
            />
          </label>

          <label>Existencia
            <input
              type="number"
              min="0"
              name="existencia"
              value={formulario.existencia}
              onChange={cambiarCampo}
              placeholder="Cantidad disponible"
            />
          </label>

          <label>Fabricante
            <select
              name="fabricante_id"
              value={formulario.fabricante_id}
              onChange={cambiarCampo}
            >
              <option value="">Selecciona un fabricante</option>

              {fabricantes.map(f => (
                <option key={f.id} value={f.id}>
                  {f.nombre}
                </option>
              ))}
            </select>
          </label>

          <label className="articulos-ancho">Descripción
            <textarea
              name="descripcion"
              value={formulario.descripcion}
              onChange={cambiarCampo}
              placeholder="Descripción del artículo..."
              rows="3"
            />
          </label>
        </div>

        <div className="articulos-busqueda">
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre o ID..."
          />

          <button className="art-btn-buscar" onClick={buscar}>
            Buscar
          </button>
        </div>

        <div className="articulos-botones">
          <button className="art-btn-insertar" onClick={insertar}>
            {editando ? "Guardar cambios" : "Insertar"}
          </button>

          <button className="art-btn-modificar" onClick={modificar}>
            Modificar
          </button>

          <button className="art-btn-limpiar" onClick={limpiar}>
            Limpiar
          </button>
        </div>
      </div>

      <div className="articulos-tabla-panel">
        <h2>Inventario de artículos</h2>
        <p>Artículos registrados: {articulos.length}</p>

        <div className="articulos-tabla-scroll">
          <table className="articulos-tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Artículo</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Existencia</th>
                <th>Fabricante</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan="7">Cargando artículos...</td>
                </tr>
              ) : articulos.length === 0 ? (
                <tr>
                  <td colSpan="7">
                    Todavía no hay artículos registrados.
                  </td>
                </tr>
              ) : (
                articulos.map(a => (
                  <tr key={a.id}>
                    <td>{a.id}</td>
                    <td>{a.nombre}</td>
                    <td>{a.descripcion}</td>
                    <td>${Number(a.precio).toFixed(2)}</td>
                    <td>{a.existencia}</td>
                    <td>{a.fabricante || "Sin fabricante"}</td>

                    <td>
                      <button
                        className="art-tabla-editar"
                        onClick={() => {
                          setFormulario({
                            id: a.id,
                            nombre: a.nombre,
                            descripcion: a.descripcion || "",
                            precio: a.precio,
                            existencia: a.existencia,
                            fabricante_id: a.fabricante_id
                          });

                          setEditando(true);
                        }}
                      >
                        Editar
                      </button>

                      <button
                        className="art-tabla-eliminar"
                        onClick={() => eliminar(a.id)}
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

export default Articulos;
