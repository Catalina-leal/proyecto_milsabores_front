import { useAppContext } from "../context/AppContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DireccionDespacho() {
  const { usuario, carrito } = useAppContext();
  const [direccion, setDireccion] = useState(usuario?.direccion || "");
  const [comentario, setComentario] = useState("");
  const navigate = useNavigate();

  if (!carrito) return <p className="text-center mt-4">Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-pink">Dirección de Despacho </h2>

      <div className="card p-4 shadow mt-3">
        <p><strong>ID Carrito:</strong> {carrito.id}</p>

        <label className="form-label mt-2">Dirección</label>
        <input
          className="form-control"
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
        />

        <label className="form-label mt-3">Comentario (opcional)</label>
        <textarea
          className="form-control"
          rows="3"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
        />

        <button
          className="btn btn-pink mt-3"
          onClick={() =>
            navigate("/pagar", {
              state: { direccion, comentario },
            })
          }
        >
          Ir a pagar →
        </button>
      </div>
    </div>
  );
}
