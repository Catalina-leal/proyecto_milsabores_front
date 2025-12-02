import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useNavigate } from "react-router-dom";
import bannerMil from "../assets/mil.png"; 

export default function CatalogoProductos() {
  const { productos, agregarAlCarrito, usuario } = useAppContext();
  const navigate = useNavigate();

  const [filtro, setFiltro] = useState("");
  const [categoria, setCategoria] = useState("");

  if (!productos || productos.length === 0) {
    return <p className="text-center mt-5 text-starbucks">Cargando productos...</p>;
  }

  const categorias = [...new Set(productos.map((p) => p.categoria))];

  const rol = usuario?.tipoUsuario?.trim().toLowerCase();
  const esAdmin = rol?.includes("admin");
  const esUsuario = usuario && !esAdmin;
  const noLogueado = !usuario;

  const productosFiltrados = productos.filter((p) => {
    const coincideNombre = p.nombre.toLowerCase().includes(filtro.toLowerCase());
    const coincideCategoria = categoria === "" || p.categoria === categoria;
    return coincideNombre && coincideCategoria;
  });

  return (
    <div className="container catalogo-starbucks mt-4">

      {/*  BANNER PRINCIPAL */}
      <div className="text-center mb-4">
        <img
          src={bannerMil}
          alt="Banner Mil Sabores"
          className="img-fluid rounded shadow"
          style={{ maxHeight: "280px", objectFit: "cover", width: "100%" }}
        />
      </div>

   
      {/*  FILTROS */}
      <div className="starbucks-filtros d-flex flex-column flex-md-row justify-content-center gap-3 mb-4">
        <input
          type="text"
          className="form-control starbucks-input"
          placeholder="Buscar productos..."
          style={{ maxWidth: "300px" }}
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />

        <select
          className="form-select starbucks-input"
          style={{ maxWidth: "250px" }}
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="">Todas las categorías</option>

          {categorias.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/*  GRID DE PRODUCTOS */}
      <div className="row">
        {productosFiltrados.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="starbucks-card">

              <img
                src={p.imagen}
                alt={p.nombre}
                className="starbucks-img"
              />

              <div className="starbucks-body">
                <h5 className="starbucks-name">{p.nombre}</h5>
                <p className="starbucks-price">${p.precio}</p>

                {/*  BOTONES */}
                <div className="mt-3">

                  {noLogueado && (
                    <button
                      className="starbucks-btn-outline w-100"
                      onClick={() => navigate("/login")}
                    >
                      Iniciar sesión para comprar
                    </button>
                  )}

                  {esUsuario && (
                    <div className="d-flex justify-content-between">
                      <Link className="starbucks-btn-outline" to={`/producto/${p.id}`}>
                        Ver detalle
                      </Link>

                      <button
                        className="starbucks-btn"
                        onClick={() => agregarAlCarrito(p)}
                      >
                        Agregar
                      </button>
                    </div>
                  )}

                  {esAdmin && (
                    <Link className="starbucks-btn-outline w-100" to={`/producto/${p.id}`}>
                      Ver detalle
                    </Link>
                  )}

                </div>
              </div>

            </div>
          </div>
        ))}

        {productosFiltrados.length === 0 && (
          <p className="text-center mt-4 text-starbucks">
            No se encontraron productos 
          </p>
        )}
      </div>
    </div>
  );
}
