import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  ShoppingCart,
  Phone,
  MapPin,
  UtensilsCrossed } from
'lucide-react';
interface NavigationProps {
  cartCount: number;
  onCartClick: () => void;
}
export function Navigation({ cartCount, onCartClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-red-950 shadow-lg py-3' : 'bg-transparent py-6'}`}>

      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollToSection('hero')}>

          <div className="bg-amber-600 p-1.5 rounded-sm">
            <UtensilsCrossed className="w-6 h-6 text-white" />
          </div>
          <span
            className={`text-2xl font-serif font-bold tracking-wide ${isScrolled ? 'text-white' : 'text-white'}`}>

            DI CARNES
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('products')}
            className="text-stone-200 hover:text-amber-400 transition-colors font-medium">

            Produtos
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-stone-200 hover:text-amber-400 transition-colors font-medium">

            Fale Conosco
          </button>
          <button
            onClick={() => scrollToSection('location')}
            className="text-stone-200 hover:text-amber-400 transition-colors font-medium">

            Localização
          </button>

          <button
            onClick={onCartClick}
            className="flex items-center gap-2 bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 rounded-sm transition-colors">

            <ShoppingCart className="w-4 h-4" />
            <span className="font-bold">Pedido ({cartCount})</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

          {isMobileMenuOpen ?
          <X className="w-6 h-6" /> :

          <Menu className="w-6 h-6" />
          }
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen &&
      <div className="md:hidden absolute top-full left-0 right-0 bg-red-950 border-t border-red-900 p-4 shadow-xl flex flex-col gap-4">
          <button
          onClick={() => scrollToSection('products')}
          className="text-left text-stone-200 py-2 border-b border-red-900">

            Produtos
          </button>
          <button
          onClick={() => scrollToSection('contact')}
          className="text-left text-stone-200 py-2 border-b border-red-900">

            Fale Conosco
          </button>
          <button
          onClick={() => scrollToSection('location')}
          className="text-left text-stone-200 py-2 border-b border-red-900">

            Localização
          </button>
          <button
          onClick={() => {
            onCartClick();
            setIsMobileMenuOpen(false);
          }}
          className="flex items-center justify-center gap-2 bg-amber-700 text-white py-3 rounded-sm w-full">

            <ShoppingCart className="w-4 h-4" />
            <span>Pedido ({cartCount})</span>
          </button>
        </div>
      }
    </nav>);

}