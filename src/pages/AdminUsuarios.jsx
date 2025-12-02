import { useEffect, useState } from "react";

export default function AdminUsuarios() {
  const API = "http://localhost:8081/api/usuarios";

  const [usuarios, setUsuarios] = useState([]);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({});

  // Cargar usuarios
  const cargar = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setUsuarios(data || []);
    } catch (error) {
      console.error("Error cargando usuarios:", error);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  // Abrir modo edición
  const editarUsuario = (u) => {
    setEditando(u.id);

    // Copiar datos sin contraseña para evitar modificaciones
    const copia = { ...u };
    delete copia.password;
    setForm(copia);
  };

  // Guardar cambios (SIN contraseña)
  const guardarCambios = async () => {
    try {
      const dataAEnviar = { ...form };

      // Eliminar contraseña del payload
      delete dataAEnviar.password;

      const res = await fetch(`${API}/${editando}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataAEnviar),
      });

      if (!res.ok) {
        alert("Error al actualizar usuario");
        return;
      }

      alert("Usuario actualizado ");

      setEditando(null);
      cargar();
    } catch (err) {
      console.error("Error:", err);
    }
  };

  // Manejar cambios del formulario
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-pink mb-4">Administrador de Usuarios </h2>

      {usuarios.length === 0 && (
        <p className="text-muted">No hay usuarios registrados.</p>
      )}

      {usuarios.length > 0 && (
        <table className="table table-bordered table-hover shadow-sm">
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>RUT</th>
              <th>Dirección</th>
              <th>Tipo Usuario</th>
              <th>Contraseña</th>
              <th style={{ width: "150px" }}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                {editando === u.id ? (
                  <>
                    {/* CAMPOS EDITABLES */}
                    <td>
                      <input
                        className="form-control"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <input
                        className="form-control"
                        name="correo"
                        value={form.correo}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <input
                        className="form-control"
                        name="rut"
                        value={form.rut}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <input
                        className="form-control"
                        name="direccion"
                        value={form.direccion}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <select
                        className="form-select"
                        name="tipoUsuario"
                        value={form.tipoUsuario}
                        onChange={handleChange}
                      >
                        <option value="usuario">usuario</option>
                        <option value="admin">admin</option>
                        <option value="Admin General">Admin General</option>
                      </select>
                    </td>

                    {/* CONTRASEÑA NO EDITABLE */}
                    <td>********</td>

                    <td>
                      <button
                        className="btn btn-pink btn-sm me-2"
                        onClick={guardarCambios}
                      >
                        Guardar
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditando(null)}
                      >
                        Cancelar
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    {/* SOLO LECTURA */}
                    <td>{u.nombre}</td>
                    <td>{u.correo}</td>
                    <td>{u.rut}</td>
                    <td>{u.direccion}</td>

                    <td>
                      <span
                        className={
                          u.tipoUsuario === "admin" ||
                          u.tipoUsuario === "Admin General"
                            ? "badge bg-danger"
                            : "badge bg-secondary"
                        }
                      >
                        {u.tipoUsuario}
                      </span>
                    </td>

                    <td>********</td>

                    <td>
                      <button
                        className="btn btn-outline-pink btn-sm"
                        onClick={() => editarUsuario(u)}
                      >
                        Editar
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
