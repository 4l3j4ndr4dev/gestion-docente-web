import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-info">
          <h3>Gestión Docente e Institucional</h3>
          <p>Asesoramiento integral y especializado para el ecosistema educativo en CABA y GBA.</p>
        </div>
        <div className="footer-links">
          <h4>Navegación</h4>
          <a href="/">Inicio</a>
          <a href="/docentes">Para Docentes</a>
          <a href="/escuelas">Para Escuelas</a>
          <a href="/nosotros">Nosotros</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Gestión Docente e Institucional. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
