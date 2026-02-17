
import React, { useState } from 'react';

const steps = [
  {
    id: 'area',
    question: '¿En qué área instalarás tu nuevo piso?',
    options: [
      { label: 'Baño / Cocina', icon: '💧', value: 'humedo' },
      { label: 'Sala / Recámara', icon: '🛋️', value: 'seco' },
      { label: 'Exterior / Terraza', icon: '☀️', value: 'exterior' }
    ]
  },
  {
    id: 'traffic',
    question: '¿Cuál es el tráfico esperado?',
    options: [
      { label: 'Bajo (Privado)', icon: '👣', value: 'bajo' },
      { label: 'Medio (Familiar)', icon: '👨‍👩‍👧', value: 'medio' },
      { label: 'Alto (Comercial)', icon: '🏢', value: 'alto' }
    ]
  },
  {
    id: 'style',
    question: '¿Qué estilo decorativo prefieres?',
    options: [
      { label: 'Minimalista', icon: '⬜', value: 'minimalista' },
      { label: 'Clásico / Rústico', icon: '🪵', value: 'clasico' },
      { label: 'Industrial / Loft', icon: '🧱', value: 'industrial' }
    ]
  }
];

const FlooringAdvisor: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleOptionSelect = (value: string) => {
    const newAnswers = { ...answers, [steps[currentStep].id]: value };
    setAnswers(newAnswers);

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
  };

  const getRecommendation = () => {
    if (answers.area === 'humedo') return { title: 'Porcelanato Antiderrapante', desc: 'Ideal para zonas con humedad, ofreciendo elegancia y máxima seguridad.' };
    if (answers.area === 'exterior') return { title: 'Piedra Natural o Deck', desc: 'Resistente a la intemperie con un look orgánico y sofisticado.' };
    if (answers.traffic === 'alto') return { title: 'Laminado de Alta Resistencia (AC5)', desc: 'Durabilidad extrema sin sacrificar la estética de la madera real.' };
    return { title: 'Madera de Ingeniería Premium', desc: 'La opción más lujosa y confortable para espacios de descanso.' };
  };

  return (
    <section id="asesor" className="py-24 bg-charcoal text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-wood/10 rounded-full blur-[120px] -ml-48 -mb-48"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Herramienta Inteligente</span>
          <h2 className="text-4xl md:text-5xl font-serif">Encuentra tu Piso Ideal</h2>
          <p className="text-stone-400 mt-4">Responde 3 preguntas y recibe una recomendación experta en 30 segundos.</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl min-h-[400px] flex flex-col justify-center">
          {!showResult ? (
            <div>
              <div className="flex justify-between mb-8">
                {steps.map((_, idx) => (
                  <div key={idx} className={`h-1 flex-1 mx-1 rounded-full ${idx <= currentStep ? 'bg-gold' : 'bg-white/20'}`}></div>
                ))}
              </div>
              
              <h3 className="text-2xl md:text-3xl font-serif mb-10 text-center">{steps[currentStep].question}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {steps[currentStep].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(opt.value)}
                    className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-gold hover:border-gold transition-all duration-300 group flex flex-col items-center text-center"
                  >
                    <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{opt.icon}</span>
                    <span className="font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center animate-fadeIn">
              <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-gold text-sm font-bold uppercase tracking-widest mb-2">Recomendación Exclusiva</h3>
              <h4 className="text-3xl font-serif mb-4">{getRecommendation().title}</h4>
              <p className="text-stone-400 max-w-md mx-auto mb-8">
                {getRecommendation().desc}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  className="w-full sm:w-auto px-8 py-3 bg-gold text-white font-bold rounded-lg hover:bg-white hover:text-charcoal transition-all"
                >
                  Ver Modelos
                </button>
                <button 
                  onClick={reset}
                  className="w-full sm:w-auto px-8 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-all"
                >
                  Reiniciar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FlooringAdvisor;
