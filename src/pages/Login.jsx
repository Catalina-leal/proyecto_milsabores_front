import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function Login() {
  const { login } = useAppContext();
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    const res = await login(correo, password);

    if (!res.ok) {
      setError("Correo o contraseña incorrectos");
      setCargando(false);
      return;
    }

    const user = res.data;
    const tipo = (user?.tipoUsuario || "").toLowerCase().trim();


    if (tipo === "admin" || tipo === "admin general") {
      navigate("/admin/productos");
    } else {
      navigate("/");
    }

    setCorreo("");
    setPassword("");
    setCargando(false);
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 className="login-title">Iniciar Sesión</h2>

        <form onSubmit={enviar} className="login-form">

          <input
            type="email"
            className="login-input"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <input
            type="password"
            className="login-input"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button className="login-btn" type="submit" disabled={cargando}>
            {cargando ? "Ingresando..." : "Iniciar Sesión"}
          </button>

          <p className="login-register">
            ¿No tienes cuenta?{" "}
            <Link to="/crear-cuenta" className="login-link">
              Crear una cuenta
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
