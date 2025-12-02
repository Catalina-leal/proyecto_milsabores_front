import { useEffect, useState } from "react";

export default function AdminProductos() {
  const API = "http://localhost:8081/api";

  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nombre: "",
    descripcion: "",
    categoria: "",
    precio: "",
    imagen: "",
  });

  const cargar = () => {
    fetch(`${API}/productos`)
      .then((r) => r.json())
      .then(setLista)
      .catch(console.error);
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const limpiarFormulario = () => {
    setForm({
      id: null,
      nombre: "",
      descripcion: "",
      categoria: "",
      precio: "",
      imagen: "",
    });
  };

  const guardar = async (e) => {
    e.preventDefault();
    const metodo = form.id ? "PUT" : "POST";
    const url = form.id
      ? `${API}/productos/${form.id}`
      : `${API}/productos`;

    const body = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      categoria: form.categoria,
      precio: Number(form.precio),
      imagen: form.imagen,
    };

    const res = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      alert(form.id ? "Producto actualizado " : "Producto agregado ");
      cargar();
      limpiarFormulario();
    } else {
      alert("Error al guardar");
    }
  };

  const editar = (p) => {
    setForm({
      id: p.id,
      nombre: p.nombre,
      descripcion: p.descripcion,
      categoria: p.categoria,
      precio: p.precio,
      imagen: p.imagen,
    });
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar producto?")) return;

    const res = await fetch(`${API}/productos/${id}`, { method: "DELETE" });

    if (res.ok) {
      alert("Producto eliminado ✔");
      cargar();
    } else {
      alert("Error al eliminar producto");
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-pink fw-bold">Administrar Productos </h2>

      {/* FORMULARIO */}
      <form
        className="card shadow-sm p-4 mb-4 border-0"
        style={{ borderRadius: "15px" }}
        onSubmit={guardar}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="text-pink m-0">
            {form.id ? "Editar Producto " : "Agregar Nuevo Producto "}
          </h5>

          {/*  BOTÓN "CREAR NUEVO PRODUCTO" SOLO EN MODO EDICIÓN */}
          {form.id && (
            <button
              type="button"
              className="btn btn-outline-pink btn-sm"
              onClick={limpiarFormulario}
            >
              Crear nuevo producto 
            </button>
          )}
        </div>

        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Nombre</label>
            <input
              name="nombre"
              className="form-control"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Categoría</label>
            <input
              name="categoria"
              className="form-control"
              value={form.categoria}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Precio</label>
            <input
              name="precio"
              type="number"
              className="form-control"
              value={form.precio}
              onChange={handleChange}
            />
          </div>

          <div className="col-12">
            <label className="form-label">Imagen (URL)</label>
            <input
              name="imagen"
              className="form-control"
              value={form.imagen}
              onChange={handleChange}
            />
          </div>

          <div className="col-12">
            <label className="form-label">Descripción</label>
            <textarea
              name="descripcion"
              className="form-control"
              value={form.descripcion}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        <button className="btn btn-pink mt-4 w-100 fw-bold py-2">
          {form.id ? "Actualizar Producto" : "Agregar Producto"}
        </button>
      </form>

      {/* TABLA DE PRODUCTOS */}
      <div className="card shadow-sm border-0" style={{ borderRadius: "15px" }}>
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th style={{ width: "150px" }}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {lista.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>{p.nombre}</strong>
                  <br />
                  <small className="text-muted">{p.descripcion}</small>
                </td>
                <td>
                  <span className="badge bg-pink">
                    {p.categoria || "Sin categoría"}
                  </span>
                </td>
                <td>${p.precio?.toLocaleString("es-CL")}</td>

                <td>
                  <button
                    className="btn btn-sm btn-outline-pink me-2"
                    onClick={() => editar(p)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => eliminar(p.id)}
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
