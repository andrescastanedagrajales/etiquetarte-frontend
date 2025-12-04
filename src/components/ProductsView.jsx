// src/components/Products.jsx

import React from "react";

const items = [
  {
    id: 1,
    name: "Bolsas de papel",
    desc: "Personalizadas y resistentes",
    price: 900,
    img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Etiquetas adhesivas",
    desc: "Calidad premium para productos",
    price: 650,
    img: "https://images.unsplash.com/photo-1562184760-a259a30b7d9b?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Marquillas",
    desc: "Para prendas y accesorios",
    price: 750,
    img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function Products() {
  return (
    <section className="bg-white text-black">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Productos destacados
          </h2>
          <a className="text-sm text-neutral-600 hover:text-black cursor-pointer">
            Ver catálogo →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl overflow-hidden border border-neutral-200 hover:shadow-md transition-shadow bg-white"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{p.name}</h3>
                <p className="text-neutral-600 text-sm">{p.desc}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-bold">${p.price}</span>
                  <button className="rounded-full bg-black text-white px-4 py-2 text-sm hover:bg-neutral-800">
                    Ver más
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
