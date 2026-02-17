
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bonewhite/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
        <div className="flex items-center">
          <a href="#" className="group block transition-transform duration-300 hover:scale-105">
            {/* Contenedor del Logo */}
            <div className="relative h-16 w-auto flex items-center">
              <img 
                src="logo.png" 
                alt="Tile Market Logo" 
                className="h-full w-auto object-contain"
                onError={(e) => {
                  // Si el logo.png no existe, mostramos la versión recreada con CSS
                  e.currentTarget.style.display = 'none';
                  const container = e.currentTarget.parentElement;
                  if (container && !container.querySelector('.fallback-logo')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'fallback-logo flex flex-col justify-center leading-none';
                    fallback.innerHTML = `
                      <span class="text-3xl md:text-4xl font-serif font-bold text-gold tracking-tight">TILE</span>
                      <span class="text-xl md:text-2xl font-serif font-medium text-stone-400 tracking-[0.2em] -mt-1">MARKET</span>
                    `;
                    container.appendChild(fallback);
                  }
                }}
              />
            </div>
          </a>
        </div>
        
        <nav className="hidden md:flex items-center space-x-10 text-[11px] font-bold tracking-[0.25em] uppercase text-stone-600">
          <a href="#catalogo" className="hover:text-gold transition-colors">Catálogo</a>
          <a href="#asesor" className="hover:text-gold transition-colors">Asesor IA</a>
          <a href="#editor" className="hover:text-gold transition-colors">Visualizador</a>
          <a href="#proyectos" className="hover:text-gold transition-colors">Proyectos</a>
          <a href="#contacto" className="ml-4 px-6 py-2.5 bg-charcoal text-white hover:bg-gold transition-all duration-300 shadow-lg shadow-charcoal/10">Contacto</a>
        </nav>

        <button className="md:hidden p-2 text-charcoal" aria-label="Menú">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
