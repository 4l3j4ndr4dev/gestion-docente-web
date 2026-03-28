"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-content">
        <Link href="/" className="logo">
          Gestión<span>Docente</span>
        </Link>
        <nav className="nav-links">
          <Link href="/">Inicio</Link>
          <Link href="/docentes">Para Docentes</Link>
          <Link href="/escuelas">Para Escuelas</Link>
          <Link href="/nosotros">Nosotros</Link>
        </nav>
        <Link href="/#contacto" className="btn-primary">
          Iniciar Consulta
        </Link>
      </div>
    </header>
  );
}
