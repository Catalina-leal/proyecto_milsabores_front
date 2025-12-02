import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function DetalleProducto() {
  const { id } = useParams();
  const { agregarAlCarrito, usuario } = useAppContext();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8081/api/productos/${id}`)
      .then((res) => res.json())
      .then(setProducto)
      .catch(() => console.error("Error cargando producto"));
  }, [id]);

  if (!producto) {
    return <p className="text-center mt-4">Cargando producto...</p>;
  }

  return (
    <div className="container mt-4">

      {/* 🔙 Botón volver */}
      <Link 
        to="/" 
        className="btn btn-outline-pink mb-3"
        style={{ fontSize: "0.9rem" }}
      >
        ← Volver al catálogo
      </Link>

      <div className="card shadow p-4">

        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="img-fluid mb-3"
          style={{ borderRadius: "10px" }}
        />

        <h2 className="text-pink">{producto.nombre}</h2>
        <p className="text-muted">{producto.categoria}</p>
        <p>{producto.descripcion}</p>

        <h3 className="text-pink">${producto.precio}</h3>

        {usuario && !usuario.tipoUsuario.toLowerCase().includes("admin") && (
          <button
            className="btn btn-pink mt-3"
            onClick={() => agregarAlCarrito(producto)}
          >
            Agregar al carrito 
          </button>
        )}
      </div>
    </div>
  );
}
