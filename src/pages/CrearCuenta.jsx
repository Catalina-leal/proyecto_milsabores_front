import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CrearCuenta() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    rut: "",
    correo: "",
    direccion: "",
    password: "",
    confirmar: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCrear = async (e) => {
    e.preventDefault();

    if (!form.correo.includes("@")) {
      alert("El correo debe incluir @");
      return;
    }

    if (form.password !== form.confirmar) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const response = await fetch("http://localhost:8081/api/usuarios/crear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.nombre,
          rut: form.rut,
          correo: form.correo,
          direccion: form.direccion,
          password: form.password,
        }),
      });

      if (!response.ok) throw new Error("Error creando usuario");

      alert("Cuenta creada con éxito 💗");
      navigate("/login");

    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un error al crear la cuenta");
    }
  };

  return (
    <div className="crear-wrapper">
      <div className="crear-card">

        <h2 className="crear-title">Crear Cuenta</h2>

        <form onSubmit={handleCrear} className="crear-form">

          <label className="crear-label">Nombre</label>
          <input
            name="nombre"
            className="crear-input"
            value={form.nombre}
            onChange={handleChange}
            required
          />

          <label className="crear-label">RUT</label>
          <input
            name="rut"
            className="crear-input"
            value={form.rut}
            onChange={handleChange}
            required
          />

          <label className="crear-label">Correo</label>
          <input
            name="correo"
            type="email"
            className="crear-input"
            value={form.correo}
            onChange={handleChange}
            required
          />

          <label className="crear-label">Dirección</label>
          <input
            name="direccion"
            className="crear-input"
            value={form.direccion}
            onChange={handleChange}
            required
          />

          <label className="crear-label">Contraseña</label>
          <input
            name="password"
            type="password"
            className="crear-input"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label className="crear-label">Confirmar contraseña</label>
          <input
            name="confirmar"
            type="password"
            className="crear-input"
            value={form.confirmar}
            onChange={handleChange}
            required
          />

          <button className="crear-btn" type="submit">
            Crear cuenta
          </button>
        </form>

        <p className="crear-login">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="crear-link">
            Inicia sesión aquí
          </Link>
        </p>

      </div>
    </div>
  );
}
