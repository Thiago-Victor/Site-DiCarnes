import React, { useState } from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../types';
interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}
const PRODUCTS: Product[] = [
{
  id: '1',
  name: 'Bife Ancho Premium',
  category: 'Beef',
  pricePerKg: 45.9,
  description:
  'Corte marmoreado e macio da costela. Perfeito para churrascarias de alto padrão.',
  imageColor: 'bg-red-900'
},
{
  id: '2',
  name: 'Filé Mignon Angus',
  category: 'Beef',
  pricePerKg: 62.5,
  description:
  'O corte mais macio da carne bovina, magro e suculento. Ideal para medalhões.',
  imageColor: 'bg-red-800'
},
{
  id: '3',
  name: 'Costeletas de Porco Berkshire',
  category: 'Pork',
  pricePerKg: 28.75,
  description:
  'Costeletas de raça heritage com marmoreio superior e sabor intenso.',
  imageColor: 'bg-rose-400'
},
{
  id: '4',
  name: 'Peito de Frango Caipira',
  category: 'Poultry',
  pricePerKg: 18.2,
  description:
  'Frango sem antibióticos, resfriado a ar. Sabor e textura limpos.',
  imageColor: 'bg-amber-200'
},
{
  id: '5',
  name: 'Carré de Cordeiro Neozelandês',
  category: 'Lamb',
  pricePerKg: 55.0,
  description:
  'Cordeiro criado a pasto, sabor delicado e incrivelmente macio.',
  imageColor: 'bg-red-700'
},
{
  id: '6',
  name: 'Carne Moída Wagyu',
  category: 'Specialty',
  pricePerKg: 32.0,
  description:
  'Blend luxuoso de carne moída para hambúrgueres e pratos gourmet.',
  imageColor: 'bg-red-950'
},
{
  id: '7',
  name: 'Barriga de Porco em Manta',
  category: 'Pork',
  pricePerKg: 22.5,
  description: 'Barriga de porco com pele, perfeita para assar ou brasear.',
  imageColor: 'bg-rose-300'
},
{
  id: '8',
  name: 'Magret de Pato',
  category: 'Poultry',
  pricePerKg: 42.0,
  description:
  'Peito de pato rico, com textura de bife e camada espessa de gordura.',
  imageColor: 'bg-amber-700'
}];

const CATEGORIES = ['Todos', 'Beef', 'Pork', 'Poultry', 'Lamb', 'Specialty'];
const CATEGORY_LABELS: Record<string, string> = {
  Todos: 'Todos',
  Beef: 'Bovina',
  Pork: 'Suína',
  Poultry: 'Aves',
  Lamb: 'Cordeiro',
  Specialty: 'Especiais'
};
export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const filteredProducts =
  activeCategory === 'Todos' ?
  PRODUCTS :
  PRODUCTS.filter((p) => p.category === activeCategory);
  return (
    <section id="products" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">
            Nossa Seleção Premium
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Fornecidos pelos melhores produtores e entregues diretamente na sua
            cozinha. Navegue pelo nosso catálogo de cortes de alta qualidade.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((category) =>
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all ${activeCategory === category ? 'bg-red-900 text-white shadow-md' : 'bg-white text-stone-600 hover:bg-stone-200 border border-stone-200'}`}>

              {CATEGORY_LABELS[category]}
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) =>
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAddToCart} />

          )}
        </div>
      </div>
    </section>);

}