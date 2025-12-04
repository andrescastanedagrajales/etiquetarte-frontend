// src/components/Footer.jsx

import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-sm text-neutral-300">
          © {new Date().getFullYear()} Etiquetarte. Todos los derechos reservados.
        </p>
        <div className="flex gap-4 text-sm text-neutral-300">
          <a className="hover:text-white cursor-pointer">Política de privacidad</a>
          <a className="hover:text-white cursor-pointer">Términos de servicio</a>
        </div>
      </div>
    </footer>
  );
}
