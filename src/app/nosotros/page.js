import "../home.css";

export const metadata = {
  title: "Nosotros | Gestión Institucional",
};

export default function NosotrosPage() {
  return (
    <div className="page-content animate-fade-in" style={{ backgroundColor: 'var(--gray-50)', minHeight: '100vh', paddingTop: '80px', paddingBottom: '0' }}>
      
      <section className="nosotros-section" id="nosotros">
        <div className="nosotros-layout">
          <div className="nosotros-text">
            <p className="section-label">Nosotros</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(26px,3vw,36px)' }}>Experiencia y Compromiso en Gestión Educativa</h2>
            <div style={{ marginTop: '24px' }}>
              <p>Somos una consultora nacida de la trayectoria real dentro de las instituciones educativas. Con casi 20 años de experiencia en la gestión integral de colegios en Provincia de Buenos Aires y CABA, entendemos que la administración escolar no es solo cargar datos, sino garantizar la estabilidad de quienes educan.</p>
              <p>Nuestra fundadora, <strong>Silvia Verónica Gómez</strong>, ha liderado departamentos de Recursos Humanos y Administración en ámbitos parroquiales y privados, especializándose en la compleja liquidación de sueldos docentes, la gestión de aranceles y el cumplimiento normativo ante organismos como ARCA e inspecciones jurisdiccionales.</p>
              <p>No somos asesores externos lejanos; hablamos el mismo idioma que los Representantes Legales y Directivos porque estuvimos ahí, gestionando desde adentro cada legajo, cada alta y cada cierre de mes con precisión y criterio profesional.</p>
            </div>
          </div>
          
          <div className="nosotros-card-wrapper">
            <div className="founder-card">
              <div className="founder-header">
                <div className="founder-avatar">
                  <img src="/fundadora.jpg" alt="Silvia Verónica Gómez" />
                </div>
                <div className="founder-info">
                  <h4>Silvia Verónica Gómez</h4>
                  <span>Fundadora & Directora</span>
                </div>
              </div>
              <div className="founder-divider"></div>
              <div className="founder-features">
                <div className="feature-item">
                  <svg viewBox="0 0 10 10" width="6" height="6" style={{fill: 'var(--violet-400)'}}><circle cx="5" cy="5" r="5"/></svg>
                  <span>Liquidación de haberes docentes</span>
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 10 10" width="6" height="6" style={{fill: 'var(--violet-400)'}}><circle cx="5" cy="5" r="5"/></svg>
                  <span>Recursos Humanos educativos</span>
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 10 10" width="6" height="6" style={{fill: 'var(--violet-400)'}}><circle cx="5" cy="5" r="5"/></svg>
                  <span>Gestión ante ARCA e inspecciones</span>
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 10 10" width="6" height="6" style={{fill: 'var(--violet-400)'}}><circle cx="5" cy="5" r="5"/></svg>
                  <span>Administración de colegios privados</span>
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 10 10" width="6" height="6" style={{fill: 'var(--violet-400)'}}><circle cx="5" cy="5" r="5"/></svg>
                  <span>Gestión de aranceles y cuotas</span>
                </div>
              </div>
              <div className="founder-badge">~20 años de experiencia</div>
            </div>
          </div>
        </div>
      </section>

      <section className="filosofia-wrapper" style={{ paddingBottom: '100px' }}>
        <div className="filosofia-header">
          <p className="section-label" style={{ color: 'var(--green-600)' }}>Filosofía Institucional</p>
          <h2 className="section-title" style={{ fontSize: 'clamp(24px,3vw,32px)' }}>Lo que nos guía cada día</h2>
        </div>
        
        <div className="mision-vision-grid">
          <div className="mv-card">
            <div className="mv-icon icon-mision">
              <svg viewBox="0 0 22 22" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <circle cx="11" cy="11" r="9"/>
                <polygon points="14.5,7.5 9,13 7.5,14.5 13,9"/>
              </svg>
            </div>
            <h3 className="mv-title-mision">Misión</h3>
            <p>Brindar soluciones administrativas y de gestión de recursos humanos a instituciones educativas y docentes, transformando procesos complejos en operaciones eficientes y seguras que garanticen el cumplimiento normativo y la salud financiera del colegio.</p>
          </div>
          
          <div className="mv-card">
            <div className="mv-icon icon-vision">
              <svg viewBox="0 0 22 22" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <path d="M1 11s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/>
                <circle cx="11" cy="11" r="3"/>
              </svg>
            </div>
            <h3 className="mv-title-vision">Visión</h3>
            <p>Ser la consultora referente en el sector educativo de Argentina, reconocida por la especialización técnica en liquidación docente y por humanizar la gestión administrativa mediante un asesoramiento personalizado y honesto.</p>
          </div>
        </div>

        <div className="valores-container">
          <h3 className="valores-title">Nuestros Valores</h3>
          <div className="valores-grid">
            <div className="valor-card border-violet">
              <svg className="valor-icon stroke-violet" viewBox="0 0 22 22" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <path d="M9 13l2 2 4-4"/>
                <rect x="3" y="3" width="16" height="16" rx="2"/>
              </svg>
              <h4 className="text-violet">Precisión Técnica</h4>
              <p>Rigurosidad absoluta en la liquidación de haberes y cargas sociales.</p>
            </div>

            <div className="valor-card border-green">
              <svg className="valor-icon stroke-green" viewBox="0 0 22 22" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L11 6.6l-2-2a5.5 5.5 0 00-7.8 7.8l2 2L11 22l7.8-7.8 2-2a5.5 5.5 0 000-7.8z"/>
              </svg>
              <h4 className="text-green">Compromiso Institucional</h4>
              <p>Entendemos el impacto de nuestra labor en la comunidad educativa.</p>
            </div>

            <div className="valor-card border-violet">
              <svg className="valor-icon stroke-violet" viewBox="0 0 22 22" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <path d="M12 2H6a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-6-6z"/>
                <path d="M12 2v6h6"/>
                <line x1="8" y1="13" x2="14" y2="13"/>
                <line x1="8" y1="17" x2="11" y2="17"/>
              </svg>
              <h4 className="text-violet">Transparencia</h4>
              <p>Comunicación clara y directa sobre la situación legal y financiera de cada trámite.</p>
            </div>

            <div className="valor-card border-green">
              <svg className="valor-icon stroke-green" viewBox="0 0 22 22" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <polygon points="11 2 13.9 8.3 21 9.3 16 14.1 17.2 21.1 11 17.8 4.8 21.1 6 14.1 1 9.3 8.1 8.3 11 2"/>
              </svg>
              <h4 className="text-green">Excelencia en el Servicio</h4>
              <p>Orientación a resultados que superen las expectativas de nuestros clientes.</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
