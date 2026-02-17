
import React, { useState } from 'react';

const projects = [
  {
    title: 'Penthouse Reforma',
    location: 'CDMX',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200',
    type: 'Madera de Roble'
  },
  {
    title: 'Villa Mediterránea',
    location: 'Málaga',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    type: 'Piedra Caliza'
  },
  {
    title: 'Loft Industrial',
    location: 'Brooklyn',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200',
    type: 'Concreto Pulido'
  }
];

const ProjectGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section id="proyectos" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Casos de Éxito</span>
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal">Galería de Proyectos</h2>
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center hover:bg-charcoal hover:text-white transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center hover:bg-charcoal hover:text-white transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {projects.map((project, idx) => (
              <div key={idx} className="min-w-full px-2">
                <div className="relative h-[600px] rounded-3xl overflow-hidden group">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 p-12 text-white">
                    <span className="text-gold font-bold text-xs uppercase tracking-widest mb-2 block">{project.type}</span>
                    <h3 className="text-4xl font-serif mb-2">{project.title}</h3>
                    <p className="text-stone-300 flex items-center space-x-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{project.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
