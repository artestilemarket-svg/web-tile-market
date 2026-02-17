
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/30 backdrop-brightness-75"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
          El fundamento de tu <span className="italic">hogar ideal</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-200 mb-10 font-light tracking-wide max-w-2xl mx-auto">
          Descubre la exclusividad en cada paso con nuestra selección curada de pisos laminados, porcelánicos y maderas nobles.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#catalogo" 
            className="w-full sm:w-auto px-10 py-4 bg-gold text-white font-semibold tracking-widest uppercase hover:bg-charcoal transition-all duration-500 transform hover:-translate-y-1"
          >
            Ver Catálogo
          </a>
          <a 
            href="#editor" 
            className="w-full sm:w-auto px-10 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 font-semibold tracking-widest uppercase hover:bg-white hover:text-charcoal transition-all duration-500"
          >
            Simulador IA
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
