import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAppContext } from "../context/AppContext";

export default function Pagar() {
  const { crearCompraDesdeCarrito, carrito } = useAppContext();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [metodo, setMetodo] = useState("tarjeta");
  const [codigo, setCodigo] = useState("");

  if (!carrito) return <p className="text-center">Cargando carrito...</p>;

  const pagar = async () => {
    const compra = await crearCompraDesdeCarrito(metodo, codigo);

    alert(
      `Estamos validando su pago.\nGuarde su ID de compra: ${compra.id}`
    );

    navigate(`/detalle-compra/${compra.id}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-pink">Pagar </h2>

      <div className="card p-4 shadow mt-3">
        <p><strong>ID Carrito:</strong> {carrito.id}</p>

        <label className="form-label mt-2">Método de pago</label>
        <select className="form-control" value={metodo} onChange={(e) => setMetodo(e.target.value)}>
          <option value="tarjeta">Tarjeta</option>
          <option value="transferencia">Transferencia</option>
        </select>

        <label className="form-label mt-2">Código de transacción</label>
        <input
          className="form-control"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />

        <button className="btn btn-pink mt-3" onClick={pagar}>
          Finalizar pago →
        </button>
      </div>
    </div>
  );
}

