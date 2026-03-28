import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();
    
    const lead = {
      profile: data.get("profile"),
      nombre: data.get("nombre"),
      email: data.get("email"),
      telefono: data.get("telefono"),
      motivo: data.get("motivo"),
      caja: data.get("caja") || "N/A",
      estado: data.get("estado") || "N/A",
      timestamp: new Date().toISOString()
    };
    
    // Buffer Local (Guardar en un archivo JSON en disco como backup temporal)
    // Esto equivale a un plugin en el servidor por si Make falla
    try {
        const bufferPath = path.join(process.cwd(), 'leads_buffer.json');
        let leads = [];
        if (fs.existsSync(bufferPath)) {
            const raw = fs.readFileSync(bufferPath);
            leads = JSON.parse(raw);
        }
        leads.push(lead);
        fs.writeFileSync(bufferPath, JSON.stringify(leads, null, 2));
    } catch(err) {
        console.error("Error en buffer local", err);
    }
    
    const file = data.get("file");
    const hasFile = file && file.name ? true : false;
    
    // TODO: En producción descomentar para la conexión con Make (Integromat)
    /*
    await fetch("https://hook.make.com/tu-webhook-id", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead)
    });
    */

    return NextResponse.json({ success: true, message: "Ficha procesada", lead });
  } catch (error) {
    console.error("API Error", error);
    return NextResponse.json({ success: false, error: "Ocurrió un error" }, { status: 500 });
  }
}
