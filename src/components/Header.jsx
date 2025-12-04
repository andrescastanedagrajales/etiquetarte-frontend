// src/components/Header.jsx
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const NavLink = ({ children }) => (
    <a className="px-3 py-2 text-sm md:text-base hover:text-neutral-300 transition-colors">
      {children}
    </a>
  );

  return (
    <header className="bg-black text-white">
      <nav className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
        {/* Logo / Marca */}
        <div className="flex items-center gap-2">
          {/* Si tienes logo: coloca el PNG en /src/assets/logoetiquetarte.png y descomenta la <img /> */}
          {/* <img src="/src/assets/logoetiquetarte.png" alt="Etiquetarte" className="h-6 w-auto" /> */}
          <span className="text-lg font-semibold tracking-wide">Etiquetarte</span>
        </div>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-2">
          <NavLink>Inicio</NavLink>
          <NavLink>Productos</NavLink>
          <NavLink>Pedidos</NavLink>
          <NavLink>Contacto</NavLink>
        </div>

        {/* CTA desktop */}
        <div className="hidden md:block">
          <button className="rounded-full bg-white text-black text-sm px-4 py-2 hover:bg-neutral-200 transition-colors">
            Cotizar
          </button>
        </div>

        {/* Botón móvil */}
        <button
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded hover:bg-white/10"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          <span className="i">☰</span>
        </button>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col">
            <NavLink>Inicio</NavLink>
            <NavLink>Productos</NavLink>
            <NavLink>Pedidos</NavLink>
            <NavLink>Contacto</NavLink>
            <button className="mt-2 rounded-full bg-white text-black text-sm px-4 py-2 hover:bg-neutral-200 transition-colors w-fit">
              Cotizar
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
