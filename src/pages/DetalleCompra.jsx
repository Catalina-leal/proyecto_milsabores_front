import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function DetalleCompra() {
  const { idCompra } = useParams();
  const { usuario } = useAppContext();

  const [compra, setCompra] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const tipo = usuario?.tipoUsuario?.trim().toLowerCase();
  const esAdmin = tipo === "admin" || tipo === "admin general";

  const API = `http://localhost:8081/api/compras/${idCompra}`;

  useEffect(() => {
    const cargarCompra = async () => {
      try {
        const res = await fetch(API);

        if (!res.ok) {
          setError("No se pudo cargar el detalle de la compra");
          setLoading(false);
          return;
        }

        const data = await res.json();
        setCompra(data);
      } catch (err) {
        setError("Error de conexión con el servidor");
      } finally {
        setLoading(false);
      }
    };

    cargarCompra();
  }, [API]);

  if (loading) return <p className="mt-5 text-center">Cargando...</p>;
  if (error) return <p className="mt-5 text-danger text-center">{error}</p>;
  if (!compra) return <p className="mt-5 text-muted text-center">Compra no encontrada</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-pink fw-bold mb-4">Detalle de Compra #{idCompra}</h2>

      {/* INFO GENERAL */}
      <div className="card p-4 shadow-sm mb-4">
        <p><strong>Método de pago:</strong> {compra.metodoPago}</p>
        <p><strong>Estado:</strong> {compra.estado}</p>
        <p><strong>Fecha:</strong> {compra.fecha || "—"}</p>
      </div>

      {/* PRODUCTOS DE LA COMPRA */}
      <h4 className="text-pink mt-4">Productos</h4>

      {compra.items?.length > 0 ? (
        <table className="table table-bordered mt-3">
          <thead className="table-light">
            <tr>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
            </tr>
          </thead>

          <tbody>
            {compra.items.map((item) => (
              <tr key={item.id}>
                <td>{item.nombre}</td>
                <td>{item.cantidad}</td>
                <td>${item.subtotal?.toLocaleString("es-CL")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-muted">No hay productos en esta compra.</p>
      )}

      {/* SOLO ADMIN PUEDE MODIFICAR */}

    </div>
  );
}
