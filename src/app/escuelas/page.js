import LeadForm from "../components/LeadForm";

export const metadata = {
  title: "Para Instituciones | Gestión Institucional",
};

export default function EscuelasPage() {
  return (
    <div className="page-content animate-fade-in" style={{ backgroundColor: 'var(--gray-50)', minHeight: '100vh', paddingBottom: '5rem' }}>
      <section style={{ padding: '120px 0 60px', textAlign: 'center', backgroundColor: 'var(--green-50)', borderBottom: '1px solid var(--green-100)' }}>
        <div className="container">
          <p className="section-label" style={{ color: 'var(--green-800)' }}>Área Institucional</p>
          <h1 className="section-title" style={{ color: 'var(--green-900)' }}>Servicios para Instituciones</h1>
          <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Soluciones en liquidación de haberes y auditoría para que puedas enfocarte en la educación.
          </p>
        </div>
      </section>
      
      <section className="container" style={{ padding: '5rem 1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 400px' }}>
            <p className="section-label" style={{ color: 'var(--green-800)' }}>Tranquilidad Legal</p>
            <h2 className="section-title" style={{ color: 'var(--green-900)' }}>Optimización Administrativa</h2>
            <p className="section-subtitle">
            Delegar la carga administrativa y el encuadre legal a expertos evita juicios laborales y optimiza el presupuesto institucional mes a mes.
            </p>
            <ul style={{ listStyle: 'none', margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: 0 }}>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <svg viewBox="0 0 28 28" fill="none" stroke="var(--green-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{ flexShrink: 0, marginTop: '4px' }}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div>
                  <strong style={{ color: 'var(--green-900)' }}>Liquidación de Haberes:</strong><br/>
                  <span style={{ color: 'var(--gray-700)' }}>Proceso exacto adaptado a las normativas docentes actuales y paritarias.</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <svg viewBox="0 0 28 28" fill="none" stroke="var(--green-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{ flexShrink: 0, marginTop: '4px' }}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div>
                  <strong style={{ color: 'var(--green-900)' }}>Auditoría Interna:</strong><br/>
                  <span style={{ color: 'var(--gray-700)' }}>Revisión preventiva del estado contable y laboral para evitar y prevenir conflictos.</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <svg viewBox="0 0 28 28" fill="none" stroke="var(--green-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{ flexShrink: 0, marginTop: '4px' }}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div>
                  <strong style={{ color: 'var(--green-900)' }}>Asistencia Legal:</strong><br/>
                  <span style={{ color: 'var(--gray-700)' }}>Defensa sólida y mediación en conflictos con el cuerpo de personal.</span>
                </div>
              </li>
            </ul>
          </div>
          <div id="contacto" style={{ flex: '1 1 400px' }}>
            <LeadForm defaultProfile="institucion" />
          </div>
        </div>
      </section>
    </div>
  );
}
