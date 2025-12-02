import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const API = "http://localhost:8081/api";

  const [usuario, setUsuario] = useState(null);
  const [carrito, setCarrito] = useState(null);
  const [productos, setProductos] = useState([]);
  const [compras, setCompras] = useState([]);

  // ============================================================
  // 1) RESTAURAR SESIÓN
  // ============================================================
  useEffect(() => {
    try {
      const stored = localStorage.getItem("usuario");
      if (stored) {
        const data = JSON.parse(stored);
        if (data?.correo) {
          setUsuario(data);
          console.log(" Sesión restaurada:", data);
        }
      }
    } catch (error) {
      console.error(" Error leyendo localStorage:", error);
    }
  }, []);

  // ============================================================
  // 2) CARGAR PRODUCTOS
  // ============================================================
  useEffect(() => {
    fetch(`${API}/productos`)
      .then((res) => res.json())
      .then(setProductos)
      .catch((err) => console.error(" Error cargando productos:", err));
  }, []);

  // ============================================================
  // 3) COMPRAS DEL USUARIO
  // ============================================================
  useEffect(() => {
    if (!usuario?.id) return;

    fetch(`${API}/compras/usuario/${usuario.id}`)
      .then((res) => res.json())
      .then(setCompras)
      .catch((err) => console.error(" Error cargando compras:", err));
  }, [usuario]);

  // ============================================================
  // 4) CREAR CARRITO AL INICIAR
  // ============================================================
  useEffect(() => {
    fetch(`${API}/carritos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuarioId: usuario?.id || null }),
    })
      .then((res) => res.json())
      .then((data) => {
        setCarrito(data);
        console.log("🛒 Carrito inicial:", data);
      })
      .catch((err) => console.error(" Error creando carrito:", err));
  }, []);

  // ============================================================
  // 5) LOGIN QUE SÍ FUNCIONA EN TU BACKEND
  // ============================================================
  const login = async (correo, password) => {
    try {
      console.log("📨 Enviando login:", correo);

      const res = await fetch(`${API}/usuarios/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, password }),
      });

      const data = await res.json();
      console.log(" RESPUESTA LOGIN:", data);

      //  Si backend responde: ok: false
      if (!data.ok) {
        return { ok: false, error: "Credenciales incorrectas" };
      }

      // Normalizar el usuario 
      const user = {
        id: data.id,
        nombre: data.nombre,
        correo: data.correo,
        rut: data.rut,
        direccion: data.direccion,
        token: data.token,
        tipoUsuario: (data.tipoUsuario || "").toLowerCase().trim(),
 //  CLAVE
      };

      setUsuario(user);
      localStorage.setItem("usuario", JSON.stringify(user));

      return { ok: true, data: user };

    } catch (err) {
      console.error(" Error login:", err);
      return { ok: false, error: "Error conectando al servidor" };
    }
  };

  // ============================================================
  // 6) LOGOUT
  // ============================================================
  const logout = () => {
    console.log(" Sesión cerrada");
    setUsuario(null);
    localStorage.removeItem("usuario");
  };

  // ============================================================
  // 7) ACTUALIZAR DIRECCIÓN
  // ============================================================
  const actualizarDireccionUsuario = async (nuevaDireccion) => {
    if (!usuario) return;

    const actualizado = { ...usuario, direccion: nuevaDireccion };

    const res = await fetch(`${API}/usuarios/${usuario.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(actualizado),
    });

    const data = await res.json();
    setUsuario(data);
    localStorage.setItem("usuario", JSON.stringify(data));

    console.log(" Dirección actualizada:", data);
  };

  // ============================================================
  // 8) AGREGAR AL CARRITO
  // ============================================================
  const agregarAlCarrito = async (producto, cantidad = 1) => {
    if (!carrito) return;

    const res = await fetch(`${API}/carritos/${carrito.id}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idProducto: producto.id,
        cantidad,
      }),
    });

    const data = await res.json();
    setCarrito(data);
    console.log("🛒 Item agregado:", data);
  };

  const limpiarCarrito = () => {
    if (!carrito) return;
    setCarrito({ ...carrito, items: [] });
  };

  // ============================================================
  // 9) CREAR COMPRA
  // ============================================================
  const crearCompraDesdeCarrito = async (metodoPago, codigoTransaccion) => {
    if (!carrito) return null;

    const res = await fetch(`${API}/compras`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        carritoId: carrito.id,
        usuarioId: usuario?.id ?? null,
        metodoPago,
        codigoTransaccion,
      }),
    });

    const compraGuardada = await res.json();
    setCompras((prev) => [...prev, compraGuardada]);
    limpiarCarrito();

    return compraGuardada;
  };

  // ============================================================
  // PROVIDER GLOBAL
  // ============================================================
  return (
    <AppContext.Provider
      value={{
        usuario,
        login,
        logout,
        actualizarDireccionUsuario,
        carrito,
        agregarAlCarrito,
        limpiarCarrito,
        crearCompraDesdeCarrito,
        productos,
        compras,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
