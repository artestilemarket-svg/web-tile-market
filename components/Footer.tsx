
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contacto" className="bg-charcoal text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
          <div>
            <div className="mb-8 h-20 flex items-center">
              <img 
                src="logo.png" 
                alt="Tile Market" 
                className="h-full w-auto object-contain brightness-110"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const container = e.currentTarget.parentElement;
                  if (container && !container.querySelector('.fallback-logo')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'fallback-logo flex flex-col justify-center leading-none';
                    fallback.innerHTML = `
                      <span class="text-4xl font-serif font-bold text-gold tracking-tight">TILE</span>
                      <span class="text-2xl font-serif font-medium text-stone-500 tracking-[0.2em] -mt-1">MARKET</span>
                    `;
                    container.appendChild(fallback);
                  }
                }}
              />
            </div>
            <p className="text-stone-400 mb-8 max-w-sm leading-relaxed">
              Transformamos espacios con los mejores materiales del mundo. Calidad garantizada, diseño sin compromisos en Tile Market.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.353 2.612 6.766 6.965 6.966 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c4.351-.2 6.763-2.612 6.966-6.966.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.2-4.353-2.612-6.766-6.966-6.966C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.783h-2.956v-3.427h2.956v-2.529c0-2.929 1.789-4.524 4.402-4.524 1.251 0 2.326.093 2.64.135v3.059l-1.81.001c-1.422 0-1.697.676-1.697 1.667v2.191h3.388l-.441 3.427h-2.947v8.783h6.096c.732 0 1.325-.593 1.325-1.325v-21.351c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Enlaces</h4>
              <ul className="space-y-4 text-stone-400">
                <li><a href="#catalogo" className="hover:text-gold transition-colors">Catálogo</a></li>
                <li><a href="#asesor" className="hover:text-gold transition-colors">Asesor IA</a></li>
                <li><a href="#editor" className="hover:text-gold transition-colors">Simulador</a></li>
                <li><a href="#proyectos" className="hover:text-gold transition-colors">Proyectos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Soporte</h4>
              <ul className="space-y-4 text-stone-400">
                <li><a href="#" className="hover:text-gold transition-colors">Instalación</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Garantía</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Mantenimiento</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Ubicación</h4>
            <div className="bg-white/5 rounded-2xl overflow-hidden mb-6 h-40">
               <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover grayscale opacity-50"
               />
            </div>
            <a 
              href="https://wa.me/1234567890" 
              className="w-full flex items-center justify-center space-x-3 py-4 bg-[#25D366] text-white font-bold rounded-xl hover:brightness-110 transition-all shadow-lg shadow-green-500/10"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48s3.481 5.229 3.481 8.404c0 6.556-5.332 11.888-11.888 11.888-2.003 0-3.963-.505-5.706-1.465l-6.378 1.697zm6.374-3.819c1.612.956 3.197 1.441 4.95 1.441 5.392 0 9.777-4.385 9.777-9.777s-4.385-9.777-9.777-9.777c-5.392 0-9.778 4.385-9.778 9.777 0 2.052.642 4.022 1.849 5.672l-1.02 3.733 3.824-.989zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              <span>Hablar con un asesor</span>
            </a>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-sm">
          <p>© 2024 Tile Market. Todos los derechos reservados.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
