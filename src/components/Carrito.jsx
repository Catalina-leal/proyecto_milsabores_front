export default function Carrito({ carrito }) {
  const total = carrito.reduce((acc, p) => acc + p.precio, 0);

  return (
    <div className="container mt-5 p-4" style={{ backgroundColor: "#F8C8DC", borderRadius: "18px" }}>
      <h3 className="text-center" style={{ color: "#E75480" }}>🛒 Tu Carrito</h3>

      {carrito.length === 0 ? (
        <p className="text-center mt-3">No has agregado nada aún 💗</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {carrito.map((item, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                {item.nombre}
                <span>${item.precio}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-center" style={{ color: "#E75480" }}>Total: ${total}</h4>
        </>
      )}
    </div>
  );
}
