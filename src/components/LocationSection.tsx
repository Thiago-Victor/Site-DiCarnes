import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

// ============================================
// CONFIGURAÇÃO DO ENDEREÇO - ALTERE AQUI
// ============================================
const LOCATION_CONFIG = {
  name: 'Di Carnes Matriz',
  type: 'Centro de Distribuição',
  street: 'Rua dos Açougueiros, 123',
  neighborhood: 'Vila Mariana',
  city: 'São Paulo, SP 04101-000',
  // Endereço completo para o Google Maps (pode ser diferente do exibido)
  fullAddress: 'Rua dos Açougueiros, 123, Vila Mariana, São Paulo, SP 04101-000',
};
// ============================================

export function LocationSection() {
  const handleGetDirections = () => {
    // Opens Google Maps with the specific address
    const encodedAddress = encodeURIComponent(LOCATION_CONFIG.fullAddress);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
      '_blank'
    );
  };
  return (
    <section id="location" className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">
            Como Chegar
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Visite nosso centro de distribuição ou retire seus pedidos no
            atacado diretamente.
          </p>
        </div>

        <div className="bg-white rounded-sm shadow-lg overflow-hidden flex flex-col md:flex-row">
          {/* Map Visual Placeholder */}
          <div
            className="md:w-2/3 bg-stone-200 min-h-[400px] relative group cursor-pointer"
            onClick={handleGetDirections}>

            {/* Simulated Map UI */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition-colors">
              <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg flex items-center gap-2 transform group-hover:scale-110 transition-transform">
                <MapPin className="text-red-600 w-5 h-5" />
                <span className="font-bold text-stone-900">
                  Ver no Google Maps
                </span>
              </div>
            </div>
          </div>

          {/* Address Info */}
          <div className="md:w-1/3 p-10 flex flex-col justify-center bg-white">
            <div className="mb-8">
              <h3 className="text-2xl font-serif font-bold text-stone-900 mb-2">
                {LOCATION_CONFIG.name}
              </h3>
              <p className="text-stone-500 uppercase tracking-wider text-sm font-bold">
                {LOCATION_CONFIG.type}
              </p>
            </div>

            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <p className="text-stone-600 leading-relaxed">
                  {LOCATION_CONFIG.street}
                  <br />
                  {LOCATION_CONFIG.neighborhood}
                  <br />
                  {LOCATION_CONFIG.city}
                </p>
              </div>

              <div className="p-4 bg-stone-50 border border-stone-100 rounded-sm">
                <p className="text-sm text-stone-500 mb-1">
                  Horário de Carga/Descarga
                </p>
                <p className="font-bold text-stone-800">
                  Seg-Sex: 4:00 - 14:00
                </p>
              </div>
            </div>

            <button
              onClick={handleGetDirections}
              className="w-full bg-stone-900 hover:bg-stone-800 text-white py-4 rounded-sm font-bold flex items-center justify-center gap-2 transition-colors">

              <Navigation className="w-5 h-5" />
              Como Chegar
            </button>
          </div>
        </div>
      </div>
    </section>);

}