import React from 'react';
import { ArrowDown } from 'lucide-react';
export function Hero() {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-stone-900">

      {/* Background Image Overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-stone-900"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="block text-amber-500 font-bold tracking-[0.2em] mb-4 text-sm md:text-base uppercase">
          Distribuição de Qualidade Premium
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Os Melhores Cortes para
          <br />
          <span className="text-amber-600">Excelência Culinária</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Di Carnes conecta fabricantes premium diretamente ao seu
          estabelecimento. Atendemos restaurantes, hotéis e varejistas com
          carnes de qualidade superior.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToProducts}
            className="bg-red-800 hover:bg-red-700 text-white px-8 py-4 rounded-sm font-bold text-lg transition-all transform hover:scale-105 shadow-lg border border-red-900">

            Ver Nosso Catálogo
          </button>
          <button
            onClick={() =>
            document.getElementById('contact')?.scrollIntoView({
              behavior: 'smooth'
            })
            }
            className="bg-transparent hover:bg-white/10 text-white border border-white/30 px-8 py-4 rounded-sm font-bold text-lg transition-all backdrop-blur-sm">

            Seja Nosso Parceiro
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ArrowDown className="w-8 h-8" />
      </div>
    </section>);

}