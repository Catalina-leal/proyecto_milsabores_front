import { useState, useEffect } from "react";
import ProductoCard from "./ProductoCard";

export default function ListaProductos({ onAgregar }) {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("http://3.88.161.171:3000/api/productos")  //  backend en AWS
      .then((res) => res.json())
      .then((data) => setProductos(data));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4" style={{ color: "#E75480" }}>
        Productos Mil Sabores 
      </h2>

      <div className="row g-4">
        {productos.map((p) => (
          <div className="col-12 col-md-4" key={p.id}>
            <ProductoCard producto={p} onAgregar={onAgregar} />
          </div>
        ))}
      </div>
    </div>
  );
}
