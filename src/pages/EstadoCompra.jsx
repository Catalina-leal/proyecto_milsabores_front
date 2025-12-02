import { useState } from "react";

export default function EstadoCompra() {
  const [id, setId] = useState("");
  const [compra, setCompra] = useState(null);
  const [error, setError] = useState("");

  const buscar = async () => {
    try {
      const res = await fetch(`http://3.88.161.171:8080/api/compras/${id}`);

      if (!res.ok) throw new Error("Compra no encontrada");

      const data = await res.json();
      setCompra(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setCompra(null);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">Estado de Compra</h2>

      <div className="card p-4 shadow-sm">
        <input
          className="form-control mb-3"
          placeholder="Ingrese ID de compra"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <button className="btn btn-pink w-100" onClick={buscar}>
          Buscar
        </button>

        {error && <p className="text-danger mt-3">{error}</p>}

        {compra && (
          <div className="mt-4">
            <h5>ID Compra: {compra.idCompra}</h5>
            <p>Método: {compra.metodoPago}</p>
            <p>Estado: {compra.estado}</p>
          </div>
        )}
      </div>
    </div>
  );
}

