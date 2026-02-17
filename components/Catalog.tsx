
import React from 'react';

const styles = [
  {
    title: 'Madera',
    desc: 'Calidez natural y elegancia eterna.',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Piedra',
    desc: 'Robustez sofisticada para interiores modernos.',
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Cerámica',
    desc: 'Versatilidad y resistencia sin límites.',
    image: 'https://images.unsplash.com/photo-1523413555809-0fb8a4a2c007?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Vinilo',
    desc: 'Tecnología y confort de vanguardia.',
    image: 'https://images.unsplash.com/photo-1622397333309-305640121b1f?auto=format&fit=crop&q=80&w=800'
  }
];

const Catalog: React.FC = () => {
  return (
    <section id="catalogo" className="py-24 bg-bonewhite">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Excelencia en Materiales</span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal">Colección por Estilo</h2>
          <div className="w-20 h-1 bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {styles.map((style, idx) => (
            <div key={idx} className="group relative overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={style.image} 
                  alt={style.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-serif mb-2">{style.title}</h3>
                <p className="text-stone-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {style.desc}
                </p>
                <button className="text-gold text-xs font-bold uppercase tracking-widest flex items-center space-x-2">
                  <span>Ver Productos</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;
