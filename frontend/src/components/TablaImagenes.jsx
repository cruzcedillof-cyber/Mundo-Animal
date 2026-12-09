import "./TablaImagenes.css";

function TablaImagenes({ imagenes = [] }) {
  return (
    <div className="contenedor-tablas-fotos">
      {imagenes.map((imagen, indice) => (
        <table className="tabla-foto-individual" key={`${imagen.archivo}-${indice}`}>
          <tbody>
            <tr>
              <td className="celda-foto">
                <img
                  src={`/imagenes/${encodeURIComponent(imagen.archivo)}`}
                  alt={imagen.nombre}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </td>
            </tr>
            <tr>
              <th>{imagen.nombre}</th>
            </tr>
            <tr>
              <td>{imagen.descripcion}</td>
            </tr>
          </tbody>
        </table>
      ))}
    </div>
  );
}

export default TablaImagenes;