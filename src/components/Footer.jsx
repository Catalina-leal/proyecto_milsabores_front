export default function Footer() {
  return (
    <footer className="footer-starbucks">
      <div className="footer-container">

        <div className="footer-col">
          <h3 className="footer-title">Mil Sabores</h3>
          <p>Pastelería artesanal con tradición y calidad.</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">Enlaces</h3>
          <a className="footer-link" href="/">Inicio</a>
          <a className="footer-link" href="/historia">Nuestra Historia</a>
          <a className="footer-link" href="/login">Iniciar Sesión</a>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">Síguenos</h3>
          <div className="footer-social">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-instagram"></i>
            <i className="bi bi-tiktok"></i>
          </div>
        </div>

      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Mil Sabores — Todos los derechos reservados.
      </p>
    </footer>
  );
}
