import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function CarritoCompra() {
  const { carrito } = useAppContext();

  if (!carrito)
    return <p className="text-center mt-4">Cargando carrito...</p>;

  if (carrito.items.length === 0) {
    return (
      <div className="container mt-4">
        <h2>Carrito de Compras 🛒</h2>
        <p className="text-center">Tu carrito está vacío 💗</p>
      </div>
    );
  }

  // -------------------------
  // CÁLCULO SEGURO DEL TOTAL
  // -------------------------
  const subtotal = carrito.items.reduce((acc, item) => {
    const precioUnitario = Number(item.precioUnitario || item.precio || 0);
    const cantidad = Number(item.cantidad || 1);
    return acc + precioUnitario * cantidad;
  }, 0);

  const iva = subtotal * 0.19;
  const total = subtotal + iva;

  return (
    <div className="container mt-4">
      <h2 className="text-pink">Carrito de Compras 🛒</h2>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Total Producto</th>
          </tr>
        </thead>
        <tbody>
          {carrito.items.map((item) => {
            const precioUnitario = Number(item.precioUnitario || item.precio || 0);
            const totalProducto = precioUnitario * Number(item.cantidad || 1);

            return (
              <tr key={item.idProducto}>
                <td>{item.nombre}</td>
                <td>{item.cantidad}</td>
                <td>${totalProducto.toFixed(0)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="text-end mt-4">
        <p>Subtotal: <strong>${subtotal.toFixed(0)}</strong></p>
        <p>IVA (19%): <strong>${iva.toFixed(0)}</strong></p>
        <h4 className="mt-2">Total: <strong className="text-pink">${total.toFixed(0)}</strong></h4>

        <Link to="/direccion-despacho" className="btn btn-pink mt-3">
          Ir a despacho →
        </Link>
      </div>
    </div>
  );
}
