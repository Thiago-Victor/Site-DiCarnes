import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { OrderSection } from './components/OrderSection';
import { ContactSection } from './components/ContactSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { Product, CartItem } from './types';
export function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
        item.id === product.id ?
        {
          ...item,
          quantity: item.quantity + 1
        } :
        item
        );
      }
      return [
      ...prev,
      {
        ...product,
        quantity: 1
      }];

    });
    // Optional: Scroll to order section on add? Or just show feedback
    // For now, we'll just let the cart count update
  };
  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
    prev.
    map((item) => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return {
          ...item,
          quantity: newQuantity
        };
      }
      return item;
    }).
    filter((item) => item.quantity > 0)
    );
  };
  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  const clearCart = () => {
    setCart([]);
  };
  const scrollToOrder = () => {
    document.getElementById('order')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-red-900 selection:text-white">
      <Navigation cartCount={cartCount} onCartClick={scrollToOrder} />

      <main>
        <Hero />
        <ProductGrid onAddToCart={addToCart} />
        <OrderSection
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onClearCart={clearCart} />

        <ContactSection />
        <LocationSection />
      </main>

      <Footer />
    </div>);

}