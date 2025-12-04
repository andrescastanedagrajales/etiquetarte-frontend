// src/components/Hero.jsx

import React from "react";

export default function Hero() {
  return (
    <section className="bg-white text-black">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Bienvenido a <span className="text-black">Etiquetarte</span>
        </h1>
        <p className="mt-4 text-neutral-600 text-lg md:text-xl max-w-3xl mx-auto">
          Diseñamos y producimos etiquetas, empaques y marquillas con la más alta calidad.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <a className="rounded-full bg-black text-white px-6 py-3 text-sm md:text-base hover:bg-neutral-800 transition-colors">
            Ver productos
          </a>
          <a className="rounded-full border border-neutral-300 text-black px-6 py-3 text-sm md:text-base hover:bg-neutral-100 transition-colors">
            Contacto
          </a>
        </div>
      </div>
    </section>
  );
}
