import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { useAppContext } from "./context/AppContext";

import Layout from "./layout/Layout";

import CatalogoProductos from "./pages/CatalogoProductos";
import DetalleProducto from "./pages/DetalleProducto";
import NuestraHistoria from "./pages/NuestraHistoria";
import MiUsuario from "./pages/MiUsuario";
import CarritoCompra from "./pages/CarritoCompra";
import DireccionDespacho from "./pages/DireccionDespacho";
import Pagar from "./pages/Pagar";
import Login from "./pages/Login";
import EstadoCompra from "./pages/EstadoCompra";

import AdminProductos from "./pages/AdminProductos";
import AdminUsuarios from "./pages/AdminUsuarios";
import AdminCompras from "./pages/AdminCompras";

import CrearCuenta from "./pages/CrearCuenta";
import ComprasRealizadas from "./pages/ComprasRealizadas";
import DetalleCompra from "./pages/DetalleCompra";

function AppRoutes() {
  const { usuario } = useAppContext();

  const tipo = usuario?.tipoUsuario?.trim().toLowerCase();
  const esAdmin = tipo === "admin" || tipo === "admin general";

  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        {/* ------------------- RUTAS PÚBLICAS ------------------- */}
        <Route index element={<CatalogoProductos />} />
        <Route path="producto/:id" element={<DetalleProducto />} />
        <Route path="historia" element={<NuestraHistoria />} />
        <Route path="login" element={<Login />} />
        <Route path="crear-cuenta" element={<CrearCuenta />} />

        {/* ------------------- USUARIO NORMAL ------------------- */}
        <Route path="mi-usuario" element={<MiUsuario />} />
        <Route path="carrito" element={<CarritoCompra />} />
        <Route path="direccion-despacho" element={<DireccionDespacho />} />
        <Route path="pagar" element={<Pagar />} />
        <Route path="estado-compra" element={<EstadoCompra />} />
        <Route path="compras-realizadas" element={<ComprasRealizadas />} />

        {/* ------------------- DETALLE COMPRA (COMPARTIDO) -------------------
           ⚠ Esta ruta funciona para cliente y admin.
           El componente DetalleCompra DEBE validar el rol.
        -------------------------------------------------------------------- */}
        <Route path="detalle-compra/:idCompra" element={<DetalleCompra />} />

        {/* ------------------- RUTAS ADMIN ------------------- */}
        {esAdmin && (
          <>
            <Route path="admin/productos" element={<AdminProductos />} />
            <Route path="admin/compras" element={<AdminCompras />} />
            <Route path="admin/usuarios" element={<AdminUsuarios />} />
          </>
        )}

        {/* 404 */}
        <Route path="*" element={<p>Página no encontrada</p>} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
