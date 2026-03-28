export const metadata = {
  title: "Especialistas en Gestión Docente e Institucional",
  description: "Asesoramiento integral en jubilaciones y liquidación de haberes para el ecosistema educativo.",
};

import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
