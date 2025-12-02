import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function ComprasRealizadas() {
  const { compras, usuario } = useAppContext();

  if (!usuario)
    return <p className="text-center mt-4">Debe iniciar sesión.</p>;

  if (!compras.length)
    return <p className="text-center mt-4">No tiene compras registradas.</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-pink">Compras Realizadas </h2>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Método</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {compras.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.metodoPago}</td>
              <td>{c.estado}</td>
              <td>
                <Link to={`/detalle-compra/${c.id}`} className="btn btn-pink">
                  Ver detalle →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


