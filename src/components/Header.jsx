import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import logo from "../assets/milsabores.png"; // tu logo

export default function Header() {
  const { usuario, carrito, logout } = useAppContext();
  const cantidad = carrito?.items?.length || 0;

  return (
    <header className="header-starbucks">
      <div className="header-container">

        <Link to="/">
          <img src={logo} alt="Logo" className="header-logo" />
        </Link>

        <nav className="header-nav">

          <Link to="/" className="header-link">Catálogo</Link>
          <Link to="/historia" className="header-link">Nuestra Historia</Link>

          {usuario && (
            <Link to="/mi-usuario" className="header-link">Mi Usuario</Link>
          )}

          {!usuario ? (
            <Link to="/login" className="header-link">Iniciar Sesión</Link>
          ) : (
            <button className="header-logout" onClick={logout}>
              Cerrar Sesión
            </button>
          )}

          {/* Carrito */}
          <Link to="/carrito" className="header-cart">
            🛒 {cantidad}
          </Link>

        </nav>
      </div>
    </header>
  );
}
