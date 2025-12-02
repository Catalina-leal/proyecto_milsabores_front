export default function NuestraHistoria() {
  return (
    <div className="historia-wrapper py-5">

      {/* TÍTULO PRINCIPAL */}
      <h2 className="historia-title text-center mb-5">
        Nuestra Historia
      </h2>

      {/* CARD PRINCIPAL */}
      <div className="historia-card">

        <p className="historia-text">
          Con la intuición de dos pololos, “Ricky” y “Pili”, nació en los años
          ochenta <strong>Pastelería Mil sabores</strong>. Ricky viajó a Alemania
          para perfeccionarse y, al volver, ambos comenzaron a vender puerta a
          puerta sus preparaciones, conquistando a los primeros clientes.
        </p>

        <p className="historia-text">
          Con el éxito alcanzado en Lago Vichuquén, decidieron transformar el
          garage de su casa en la primera pastelería. Su historia incluso llegó a
          la televisión en Sábado Gigante, lo que incrementó aún más su fama.
        </p>

        <p className="historia-text">
          Con raíces alemanas y creatividad chilena, los productos milsabores
          siempre se han distinguido por su elaboración artesanal, sin
          preservantes ni colorantes, manteniendo recetas auténticas desde 1983.
        </p>

        <p className="historia-text">
          Hoy el legado continúa gracias a Pilar, Isadora y su tía Paz, quienes
          mantienen viva la tradición y dulzura de Hildegard.
        </p>

        <p className="historia-frase text-center">
          “La vida es pasión, la pasión vida”
        </p>

        {/* VIDEO ESTILO STARBUCKS */}
        <div className="video-wrapper mt-5">
          <iframe
            src="https://www.youtube.com/embed/GyhUQ-YCeYE?autoplay=1&mute=1"
            title="Pastelería Hildegard"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>

        {/* SUBTÍTULO */}
        <h3 className="historia-subtitle mt-5">¿Quiénes somos?</h3>

        <p className="historia-text">
          Somos una pastelería chilena con tradición alemana desde 1983. Cada
          producto está hecho con cariño, con materias primas de excelencia y
          recetas que no han cambiado su sabor original.
        </p>

        <p className="historia-text">
          Nuestro equipo está conformado por colaboradores que llevan más de 25
          años trabajando con nosotros, formando una verdadera familia.
        </p>

        <p className="historia-text">
          Nuestro propósito es ofrecer productos frescos, deliciosos y de alta
          calidad, en un ambiente familiar que transforme cada visita en un
          momento inolvidable.
        </p>
      </div>
    </div>
  );
}
