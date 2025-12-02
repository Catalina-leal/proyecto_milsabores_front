export default function ProductoCard({ producto, onAgregar }) {
  return (
    <div className="card shadow-sm" style={{ borderRadius: "18px" }}>
      <img
        src={producto.imagen}
        className="card-img-top"
        style={{ borderRadius: "18px 18px 0 0" }}
        alt={producto.nombre}
      />

      <div
        className="card-body text-center"
        style={{ backgroundColor: "#FDE2E4", borderRadius: "0 0 18px 18px" }}
      >
        <h5 style={{ color: "#E75480" }}>{producto.nombre}</h5>
        <p className="text-muted">${producto.precio}</p>

        <button
          className="btn"
          style={{
            backgroundColor: "#F8C8DC",
            borderRadius: "20px",
            color: "#E75480",
            fontWeight: "bold",
          }}
          onClick={() => onAgregar(producto)}
        >
          Agregar al carrito 
        </button>
      </div>
    </div>
  );
}
