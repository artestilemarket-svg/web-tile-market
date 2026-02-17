
import React, { useState, useRef } from 'react';
import { editImageWithGemini } from '../services/geminiService';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const result = await editImageWithGemini(image, prompt);
      setImage(result);
      setPrompt('');
    } catch (err: any) {
      setError(err.message || 'Error al procesar la imagen');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section id="editor" className="py-24 bg-bonewhite">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/2">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Tecnología Gemini 2.5</span>
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">Visualizador de Sueños</h2>
            <p className="text-stone-600 mb-10 text-lg leading-relaxed">
              Sube una foto de tu espacio y pídele a nuestra IA que la transforme. 
              Prueba con: <span className="italic font-medium">"Cambia el piso a mármol blanco"</span>, 
              <span className="italic font-medium">"Añade un filtro cálido"</span> o 
              <span className="italic font-medium">"Pon piso de madera oscura"</span>.
            </p>

            <div className="space-y-6">
              <div className="relative">
                <input 
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe el cambio que deseas..."
                  className="w-full px-6 py-4 bg-white border border-stone-200 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all shadow-sm"
                  disabled={!image || isProcessing}
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 px-6 py-4 bg-charcoal text-white font-bold rounded-xl hover:bg-stone-800 transition-all flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span>{image ? 'Cambiar Foto' : 'Subir Foto'}</span>
                </button>

                <button
                  onClick={handleEdit}
                  disabled={!image || !prompt || isProcessing}
                  className={`flex-1 px-6 py-4 font-bold rounded-xl transition-all flex items-center justify-center space-x-2 ${
                    !image || !prompt || isProcessing 
                    ? 'bg-stone-200 text-stone-400 cursor-not-allowed' 
                    : 'bg-gold text-white hover:bg-yellow-600 shadow-lg shadow-gold/20'
                  }`}
                >
                  {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>Transformar</span>
                    </>
                  )}
                </button>
              </div>

              {error && (
                <p className="text-red-500 text-sm font-medium bg-red-50 p-4 rounded-lg border border-red-100">
                  ⚠️ {error}
                </p>
              )}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="relative aspect-video lg:aspect-square bg-stone-100 rounded-3xl overflow-hidden border-2 border-dashed border-stone-300 flex items-center justify-center">
              {image ? (
                <div className="relative w-full h-full group">
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                  {isProcessing && (
                    <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm flex items-center justify-center flex-col text-white">
                      <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mb-4"></div>
                      <p className="font-serif italic text-lg">Rediseñando tu espacio...</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-stone-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-stone-400 font-medium">Sube una imagen para comenzar la magia</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
    </section>
  );
};

export default ImageEditor;
