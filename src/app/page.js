"use client";

import Link from "next/link";
import "./home.css";

export default function Home() {
  return (
    <div className="home-page animate-fade-in">
      <section className="hero">
        <div className="container hero-content">
          <p className="section-label" style={{ color: 'var(--violet-800)' }}>Consultoría Educativa Especializada</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>Gestión Ágil para Docentes e Instituciones</h1>
          <p className="section-subtitle" style={{ maxWidth: '700px', margin: '0 auto 2.5rem', fontSize: '18px' }}>
            Acompañamiento integral en jubilaciones y liquidación de haberes para el ecosistema educativo.
          </p>
          <div className="hero-actions">
            <Link href="#perfiles" className="btn-primary">Iniciar Consulta</Link>
          </div>
        </div>
      </section>

      <section id="perfiles" className="services-section">
        <p className="section-label">Nuestros servicios</p>
        <h2 className="section-title">¿En qué te ayudamos?</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Cobertura integral para todos los aspectos de la carrera docente.
        </p>
        
        <div className="services-grid">
          {/* Card 1: Violeta */}
          <Link href="/docentes" className="service-card">
            <div className="icon-container icon-violet">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h3>Jubilaciones y retiro</h3>
            <p>Gestionamos tu expediente jubilatorio de principio a fin, con seguimiento personalizado.</p>
            <span className="btn-service btn-service-violet">
              Ver servicio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </Link>

          {/* Card 2: Verde */}
          <Link href="/docentes" className="service-card">
            <div className="icon-container icon-green">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <h3>Reajustes de haberes</h3>
            <p>Calculamos y gestionamos retroactivos y reajustes de salario que te corresponden.</p>
            <span className="btn-service btn-service-green">
              Ver servicio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </Link>

          {/* Card 3: Violeta */}
          <Link href="/docentes" className="service-card">
            <div className="icon-container icon-violet">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <polyline points="11 8 11 12 14 15"></polyline>
              </svg>
            </div>
            <h3>Auditoría de liquidaciones</h3>
            <p>Revisión exhaustiva de tus recibos de sueldo para detectar errores y diferencias.</p>
            <span className="btn-service btn-service-violet">
              Ver servicio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </Link>

          {/* Card 4: Verde */}
          <Link href="/escuelas" className="service-card">
            <div className="icon-container icon-green">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3>Asesoría legal laboral</h3>
            <p>Orientación en conflictos laborales, sumarios y cuestiones legales del ámbito educativo.</p>
            <span className="btn-service btn-service-green">
              Ver servicio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </Link>

          {/* Card 5: Violeta */}
          <Link href="/docentes" className="service-card">
            <div className="icon-container icon-violet">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
                <path d="M8 14h.01"></path>
                <path d="M12 14h.01"></path>
                <path d="M16 14h.01"></path>
                <path d="M8 18h.01"></path>
                <path d="M12 18h.01"></path>
                <path d="M16 18h.01"></path>
              </svg>
            </div>
            <h3>Gestión de trámites</h3>
            <p>Representación y seguimiento ante organismos provinciales y nacionales de educación.</p>
            <span className="btn-service btn-service-violet">
              Ver servicio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </Link>

          {/* Card 6: Verde */}
          <Link href="/escuelas" className="service-card">
            <div className="icon-container icon-green">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3>Consultoría institucional</h3>
            <p>Acompañamiento estratégico para escuelas y colegios en la gestión de su personal.</p>
            <span className="btn-service btn-service-green">
              Ver servicio
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <section className="achievements-bar">
        <div className="container achievements-grid">
          <div className="achievement-item">
            <h3 className="achievement-number">+15</h3>
            <p>Años de trayectoria</p>
          </div>
          <div className="achievement-item">
            <h3 className="achievement-number">+500</h3>
            <p>Auditorías finalizadas</p>
          </div>
          <div className="achievement-item">
            <h3 className="achievement-number">100%</h3>
            <p>Atención Confidencial</p>
          </div>
        </div>
      </section>
    </div>
  );
}
