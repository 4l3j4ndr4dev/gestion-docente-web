"use client";

import { useState } from "react";
import "./LeadForm.css";

export default function LeadForm({ defaultProfile = "" }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [motivo, setMotivo] = useState("");
  const [caja, setCaja] = useState("");
  const [estado, setEstado] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");

  const isDocente = profile === "docente";
  const isInstitucion = profile === "institucion";
  const isJubilacion = motivo === "jubilacion";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    
    try {
      const formData = new FormData();
      formData.append("profile", profile);
      formData.append("nombre", e.target.nombre.value);
      formData.append("email", e.target.email.value);
      formData.append("telefono", e.target.telefono.value);
      formData.append("motivo", motivo);
      if (caja) formData.append("caja", caja);
      if (estado) formData.append("estado", estado);
      if (file) formData.append("file", file);

      const res = await fetch("/api/contacto", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("idle");
        alert("Ocurrió un error salvando los datos.");
      }
    } catch (err) {
      console.error(err);
      setStatus("idle");
    }
  };

  return (
    <div className="lead-form-container glass-panel">
      {status === "success" ? (
        <div className="form-success text-center">
          <div style={{ fontSize: '3rem', margin: '1rem 0' }}>✅</div>
          <h3>¡Consulta Recibida con Éxito!</h3>
          <p style={{ margin: '1rem 0', color: 'var(--text-muted)' }}>Hemos recibido tu ficha. Un especialista analizará tu caso y se comunicará a la brevedad.</p>
          <button className="btn-outline" onClick={() => {setStatus("idle"); setMotivo("");}}>Enviar Otra Consulta</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="lead-form animate-fade-in">
          <div className="form-group">
            <label>1. ¿Cuál es tu perfil?</label>
            <div className="radio-group">
              <label className={profile === "docente" ? "active" : ""}>
                <input type="radio" name="profile" value="docente" checked={profile === "docente"} onChange={(e) => {setProfile(e.target.value); setMotivo("");}} required />
                👨‍🏫 Docente
              </label>
              <label className={profile === "institucion" ? "active" : ""}>
                <input type="radio" name="profile" value="institucion" checked={profile === "institucion"} onChange={(e) => {setProfile(e.target.value); setMotivo("");}} />
                🏫 Institución
              </label>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Nombre Completo</label>
              <input type="text" name="nombre" required placeholder="Ingresa tu nombre" />
            </div>
            <div className="form-group">
              <label>Email de Contacto</label>
              <input type="email" name="email" required placeholder="tu@email.com" />
            </div>
          </div>

          <div className="form-group">
            <label>Teléfono (Opcional)</label>
            <input type="tel" name="telefono" placeholder="Cod. Área + Número" />
          </div>

          {profile && (
            <div className="form-group animate-fade-in">
              <label>2. Motivo de Consulta</label>
              <select value={motivo} onChange={(e) => setMotivo(e.target.value)} required>
                <option value="">Selecciona un motivo...</option>
                {isDocente ? (
                  <>
                    <option value="jubilacion">Jubilaciones</option>
                    <option value="reajuste">Reajuste de Haberes</option>
                    <option value="otro">Otro tipo de consulta</option>
                  </>
                ) : (
                  <>
                    <option value="liquidacion">Liquidación de Haberes</option>
                    <option value="auditoria">Auditoría / Conflicto Legal</option>
                    <option value="otro">Otro tipo de consulta</option>
                  </>
                )}
              </select>
            </div>
          )}

          {isDocente && isJubilacion && (
            <div className="conditional-fields animate-fade-in">
              <label style={{ marginBottom: '1rem', display: 'block' }}>3. Detalles de Jubilación</label>
              <div className="form-group">
                <label style={{ fontSize: '0.85rem' }}>Caja Previsional</label>
                <select value={caja} onChange={(e) => setCaja(e.target.value)} required>
                  <option value="">Selecciona la caja...</option>
                  <option value="ips">IPS Provincia</option>
                  <option value="anses">ANSES</option>
                  <option value="otra">Caja Propia / Otra</option>
                </select>
              </div>

              <div className="form-group">
                <label style={{ fontSize: '0.85rem' }}>Estado del Trámite</label>
                <div className="radio-group small">
                  <label className={estado === "iniciar" ? "active" : ""}>
                    <input type="radio" name="estado" value="iniciar" onChange={(e)=>setEstado(e.target.value)} required /> A iniciar
                  </label>
                  <label className={estado === "curso" ? "active" : ""}>
                    <input type="radio" name="estado" value="curso" onChange={(e)=>setEstado(e.target.value)} /> En curso
                  </label>
                  <label className={estado === "denegado" ? "active" : ""}>
                    <input type="radio" name="estado" value="denegado" onChange={(e)=>setEstado(e.target.value)} /> Denegado
                  </label>
                </div>
              </div>

              <div className="form-group file-upload">
                <label style={{ fontSize: '0.85rem' }}>Adjuntar último recibo de sueldo (Opcional recomendado)</label>
                <input type="file" onChange={(e) => setFile(e.target.files[0])} accept=".pdf,.png,.jpg" />
                <small>Formatos: PDF, JPG, PNG.</small>
              </div>
            </div>
          )}

          <button type="submit" className="btn-primary w-100 mt-2" disabled={status === "submitting"}>
            {status === "submitting" ? "Enviando Ficha..." : "Iniciar Consulta Ahora"}
          </button>
        </form>
      )}
    </div>
  );
}
