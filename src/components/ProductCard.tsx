import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';
interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}
const CATEGORY_LABELS: Record<string, string> = {
  Beef: 'Bovina',
  Pork: 'Suína',
  Poultry: 'Aves',
  Lamb: 'Cordeiro',
  Specialty: 'Especiais'
};
export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200 overflow-hidden flex flex-col h-full">
      <div
        className={`h-48 w-full ${product.imageColor} relative overflow-hidden`}>

        {/* Placeholder for actual product image */}
        <div className="absolute inset-0 flex items-center justify-center text-white/20 font-serif text-4xl font-bold select-none group-hover:scale-110 transition-transform duration-500">
          {CATEGORY_LABELS[product.category]}
        </div>
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider text-stone-800 rounded-sm">
          {CATEGORY_LABELS[product.category]}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif font-bold text-stone-900 leading-tight">
            {product.name}
          </h3>
        </div>

        <p className="text-stone-500 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="pt-4 border-t border-stone-100 flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-stone-400 uppercase">
              Preço por kg
            </span>
            <span className="text-lg font-bold text-red-900">
              R$ {product.pricePerKg.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => onAdd(product)}
            className="bg-stone-900 hover:bg-amber-700 text-white p-3 rounded-full transition-colors shadow-md group-hover:shadow-lg"
            aria-label={`Adicionar ${product.name} ao pedido`}>

            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>);

}