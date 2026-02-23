import React from 'react';
import { UtensilsCrossed, Facebook, Instagram, Linkedin } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-amber-700 p-1.5 rounded-sm">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-serif font-bold text-white tracking-wide">
                DI CARNES
              </span>
            </div>
            <p className="max-w-sm mb-6 text-stone-500">
              Conectando fabricantes premium de carnes às melhores cozinhas do
              mundo. Qualidade, confiabilidade e tradição em cada corte.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#products"
                  className="hover:text-amber-500 transition-colors">

                  Catálogo de Produtos
                </a>
              </li>
              <li>
                <a
                  href="#order"
                  className="hover:text-amber-500 transition-colors">

                  Fazer Pedido
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-amber-500 transition-colors">

                  Suporte
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="hover:text-amber-500 transition-colors">

                  Nossa Localização
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6">Jurídico</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">
                  Termos de Serviço
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">
                  Política de Entrega
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">
                  Devoluções
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Di Carnes Distribuição. Todos os
            direitos reservados.
          </p>
          <p>Projetado para Qualidade.</p>
        </div>
      </div>
    </footer>);

}