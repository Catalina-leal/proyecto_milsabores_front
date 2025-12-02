import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AdminCompras() {
  const [compras, setCompras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [estadoTemp, setEstadoTemp] = useState({});

  const API = "http://localhost:8081/api/compras";

  //  Cargar compras
  useEffect(() => {
    const cargarCompras = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();

        setCompras(data || []);

        const inicial = {};
        data.forEach((c) => {
          inicial[c.id] = c.estado || "Validando pago";
        });

        setEstadoTemp(inicial);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    cargarCompras();
  }, []);

  // ⭐ ACTUALIZAR ESTADO CON VISUALIZACIÓN INMEDIATA
  const actualizarEstado = async (idCompra) => {
    const nuevoEstado = estadoTemp[idCompra];

    try {
      const res = await fetch(`${API}/${idCompra}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: nuevoEstado }),
      });

      if (!res.ok) {
        alert("Error al actualizar estado");
        return;
      }

      await res.json(); // No confiamos en lo que devuelve el backend

      // ⭐ 1) Actualizar la tabla visualmente al instante
      setCompras((prev) =>
        prev.map((c) =>
          c.id === idCompra ? { ...c, estado: nuevoEstado } : c
        )
      );

      // ⭐ 2) Asegurar que el select queda sincronizado
      setEstadoTemp((prev) => ({
        ...prev,
        [idCompra]: nuevoEstado,
      }));

      alert("Pedido actualizado correctamente");
    } catch (err) {
      console.error("Error actualizando:", err);
    }
  };

  return (
    <div className="container-fluid mt-4 px-4">
      <h2 className="text-pink mb-4 fw-bold" style={{ fontSize: "2rem" }}>
        Administrador de Compras 
      </h2>

      {loading && <p>Cargando compras...</p>}

      {!loading && compras.length === 0 && (
        <p className="text-muted">No existen compras registradas.</p>
      )}

      {!loading && compras.length > 0 && (
        <div className="table-responsive">
          <table className="table table-hover table-bordered w-100 shadow-sm bg-white">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Método de Pago</th>
                <th>Estado Actual</th>
                <th>Nuevo Estado</th>
                <th>Actualizar</th>
                <th>Ver</th>
              </tr>
            </thead>

            <tbody>
              {compras.map((c) => (
                <tr key={c.id}>
                  <td className="fw-bold">{c.id}</td>
                  <td>{c.metodoPago || "—"}</td>

                  {/* ESTADO ACTUAL — SE VE ACTUALIZADO */}
                  <td className="fw-bold text-primary">
                    {c.estado || "Pendiente"}
                  </td>

                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={estadoTemp[c.id]}
                      onChange={(e) =>
                        setEstadoTemp({
                          ...estadoTemp,
                          [c.id]: e.target.value,
                        })
                      }
                    >
                      <option value="Validando pago">Validando pago</option>
                      <option value="Pagado">Pagado</option>
                      <option value="Pago rechazado">Pago rechazado</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="btn btn-sm btn-success w-100"
                      onClick={() => actualizarEstado(c.id)}
                    >
                      Actualizar
                    </button>
                  </td>

                  <td>
                    <Link
                      className="btn btn-sm btn-pink w-100"
                      to={`/detalle-compra/${c.id}`}
                    >
                      Ver →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
