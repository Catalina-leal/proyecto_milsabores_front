import { useAppContext } from "../context/AppContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MiUsuario() {
  const { usuario, actualizarDireccionUsuario } = useAppContext();
  const [direccion, setDireccion] = useState(usuario?.direccion || "");
  const [compraId, setCompraId] = useState("");
  const navigate = useNavigate();

  if (!usuario)
    return <p className="text-center mt-4">Debe iniciar sesión.</p>;

  const rol = usuario?.tipoUsuario?.trim().toLowerCase();
  const esUsuarioNormal = rol === "usuario" || !rol.includes("admin");

  const verEstadoCompra = () => {
    if (!compraId.trim()) {
      alert("Debe ingresar un ID de compra");
      return;
    }
    navigate(`/detalle-compra/${compraId}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-pink">Mi Usuario</h2>

      <p><strong>Nombre:</strong> {usuario.nombre}</p>
      <p><strong>RUT:</strong> {usuario.rut}</p>
      <p><strong>Correo:</strong> {usuario.correo}</p>

      <label className="form-label mt-3">Dirección</label>
      <input
        className="form-control"
        value={direccion}
        onChange={(e) => setDireccion(e.target.value)}
      />

      <button
        className="btn btn-pink mt-3"
        onClick={() => actualizarDireccionUsuario(direccion)}
      >
        Guardar cambios
      </button>

      {/* ⭐ SOLO USUARIO NORMAL PUEDE VER ESTADO DE COMPRA */}
      {esUsuarioNormal && (
        <div className="mt-5 p-3 border rounded shadow-sm">
          <h4 className="text-pink mb-3">Consultar estado de mi compra</h4>

          <input
            className="form-control mb-2"
            placeholder="Ingrese el ID de su compra"
            value={compraId}
            onChange={(e) => setCompraId(e.target.value)}
          />

          <button
            className="btn btn-outline-pink w-100"
            onClick={verEstadoCompra}
          >
            Ver estado →
          </button>
        </div>
      )}
    </div>
  );
}


