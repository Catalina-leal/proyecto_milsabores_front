import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Footer from "../components/Footer";
import logo from "../assets/milsabores.png";

export default function Layout() {
  const { usuario, logout, carrito } = useAppContext();
  const navigate = useNavigate();

  const rol = usuario?.tipoUsuario
    ? usuario.tipoUsuario.toString().trim().toLowerCase()
    : "";

  const esAdmin = rol.includes("admin");
  const cantidadCarrito = carrito?.items?.length || 0;

  const cerrarSesion = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="d-flex flex-column min-vh-100">

      {/* =================================================
          🌿 HEADER STARBUCKS PREMIUM
      ================================================= */}
      <header className="header-starbucks">
        <div className="header-container">

          {/* ⭐ LOGO GRANDE PREMIUM */}
          <Link to="/">
            <img
              src={logo}
              alt="Mil Sabores Logo"
              className="header-logo"
            />
          </Link>

          {/* ⭐ MENÚ DE NAVEGACIÓN */}
          <nav className="header-nav">

            <Link to="/" className="header-link">
              Catálogo
            </Link>

            <Link to="/historia" className="header-link">
              Nuestra Historia
            </Link>

            {/* ⭐ ADMIN */}
            {esAdmin && (
              <>
                <Link to="/admin/productos" className="header-link">
                  Productos
                </Link>

                <Link to="/admin/compras" className="header-link">
                  Compras
                </Link>

                <Link to="/admin/usuarios" className="header-link">
                  Usuarios
                </Link>
              </>
            )}

            {/* ⭐ MI USUARIO */}
            {usuario && (
              <Link to="/mi-usuario" className="header-link">
                Mi Usuario
              </Link>
            )}

            {/* ⭐ LOGIN / LOGOUT */}
            {!usuario ? (
              <Link to="/login" className="header-link">
                Iniciar Sesión
              </Link>
            ) : (
              <button className="header-logout" onClick={cerrarSesion}>
                Cerrar Sesión
              </button>
            )}

            {/* ⭐ CARRITO SOLO USUARIO NORMAL */}
            {!esAdmin && usuario && (
              <Link to="/carrito" className="header-cart">
                🛒 {cantidadCarrito}
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* =================================================
          🌿 CONTENIDO PRINCIPAL
      ================================================= */}
      <main className="flex-grow-1 container py-4">
        <Outlet />
      </main>

      {/* =================================================
          🌿 FOOTER STARBUCKS
      ================================================= */}
      <Footer />
    </div>
  );
}
