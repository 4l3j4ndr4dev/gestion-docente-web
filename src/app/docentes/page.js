import LeadForm from "../components/LeadForm";

export const metadata = {
  title: "Para Docentes | Gestión Institucional",
};

export default function DocentesPage() {
  return (
    <div className="page-content animate-fade-in" style={{ backgroundColor: 'var(--gray-50)', minHeight: '100vh', paddingBottom: '5rem' }}>
      <section style={{ padding: '120px 0 60px', textAlign: 'center', backgroundColor: 'var(--violet-50)', borderBottom: '1px solid var(--violet-100)' }}>
        <div className="container">
          <p className="section-label">Área Docente</p>
          <h1 className="section-title">Protegemos tu Futuro</h1>
          <p className="section-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Especialistas en la gestión ágil y transparente de tus trámites jubilatorios y reajustes.
          </p>
        </div>
      </section>
      
      <section className="container" style={{ padding: '5rem 1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 400px' }}>
            <p className="section-label">Tus Derechos</p>
            <h2 className="section-title">Tu Jubilación en Manos de Expertos</h2>
            <p className="section-subtitle">
              Conocemos cómo funciona el IPS y ANSES por dentro. Nos encargamos del proceso para que obtengas el mejor haber posible.
            </p>
            <ul style={{ listStyle: 'none', margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: 0 }}>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <svg viewBox="0 0 28 28" fill="none" stroke="var(--violet-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{ flexShrink: 0, marginTop: '4px' }}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div>
                  <strong style={{ color: 'var(--violet-900)' }}>Jubilaciones Ordinarias e Invalidez:</strong><br/>
                  <span style={{ color: 'var(--gray-700)' }}>Tramitamos tu expediente de principio a fin sin demoras.</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <svg viewBox="0 0 28 28" fill="none" stroke="var(--violet-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{ flexShrink: 0, marginTop: '4px' }}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div>
                  <strong style={{ color: 'var(--violet-900)' }}>Reajustes de Haberes:</strong><br/>
                  <span style={{ color: 'var(--gray-700)' }}>Si el sistema liquidó mal tu sueldo, lo corregimos rápidamente.</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <svg viewBox="0 0 28 28" fill="none" stroke="var(--violet-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{ flexShrink: 0, marginTop: '4px' }}>
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div>
                  <strong style={{ color: 'var(--violet-900)' }}>Trámites Denegados:</strong><br/>
                  <span style={{ color: 'var(--gray-700)' }}>Analizamos los obstáculos legales y apelamos a tu favor.</span>
                </div>
              </li>
            </ul>
          </div>
          <div id="contacto" style={{ flex: '1 1 400px' }}>
            <LeadForm defaultProfile="docente" />
          </div>
        </div>
      </section>
    </div>
  );
}
