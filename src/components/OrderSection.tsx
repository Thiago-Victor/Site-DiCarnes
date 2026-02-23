import React, { useState } from 'react';
import { Trash2, Send, ShoppingBag } from 'lucide-react';
import { CartItem, OrderFormData } from '../types';
interface OrderSectionProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}
export function OrderSection({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: OrderSectionProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    businessName: '',
    contactPerson: '',
    phone: '',
    email: '',
    address: '',
    specialInstructions: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'>(
    'idle');
  const total = cart.reduce(
    (sum, item) => sum + item.pricePerKg * item.quantity,
    0
  );
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      console.log('PEDIDO ENVIADO AO FABRICANTE:', {
        customer: formData,
        items: cart,
        total: total
      });
      setSubmitStatus('success');
      setIsSubmitting(false);
      onClearCart();
      setFormData({
        businessName: '',
        contactPerson: '',
        phone: '',
        email: '',
        address: '',
        specialInstructions: ''
      });
    }, 1500);
  };
  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
  {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  if (submitStatus === 'success') {
    return (
      <section id="order" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Send className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-stone-900 mb-4">
            Pedido Recebido!
          </h2>
          <p className="text-stone-600 mb-8">
            Seu pedido foi transmitido com sucesso aos nossos parceiros
            fabricantes. Entraremos em contato em breve para confirmar os
            detalhes de entrega.
          </p>
          <button
            onClick={() => setSubmitStatus('idle')}
            className="bg-stone-900 text-white px-8 py-3 rounded-sm font-bold hover:bg-stone-800 transition-colors">

            Fazer Outro Pedido
          </button>
        </div>
      </section>);

  }
  return (
    <section id="order" className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">
            Complete Seu Pedido
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Cart Summary */}
          <div className="bg-stone-50 p-8 rounded-sm border border-stone-200 h-fit">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-200">
              <ShoppingBag className="w-6 h-6 text-red-900" />
              <h3 className="text-xl font-bold text-stone-900">
                Resumo do Pedido
              </h3>
            </div>

            {cart.length === 0 ?
            <div className="text-center py-12 text-stone-500">
                <p>Seu carrinho está vazio.</p>
                <p className="text-sm mt-2">
                  Adicione produtos do catálogo para começar.
                </p>
              </div> :

            <div className="space-y-4">
                {cart.map((item) =>
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 rounded-sm shadow-sm">

                    <div className="flex-1">
                      <h4 className="font-bold text-stone-900">{item.name}</h4>
                      <p className="text-sm text-stone-500">
                        R$ {item.pricePerKg.toFixed(2)} / kg
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-stone-300 rounded-sm">
                        <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="px-3 py-1 hover:bg-stone-100 text-stone-600">

                          -
                        </button>
                        <span className="px-3 py-1 font-mono text-sm border-x border-stone-300 min-w-[3ch] text-center">
                          {item.quantity}
                        </span>
                        <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="px-3 py-1 hover:bg-stone-100 text-stone-600">

                          +
                        </button>
                      </div>
                      <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-stone-400 hover:text-red-600 transition-colors">

                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
              )}

                <div className="mt-8 pt-6 border-t border-stone-200">
                  <div className="flex justify-between items-center text-xl font-bold text-stone-900">
                    <span>Total Estimado</span>
                    <span>R$ {total.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-stone-500 mt-2 text-right">
                    *Peso e preço final podem variar ligeiramente após pesagem.
                  </p>
                </div>
              </div>
            }
          </div>

          {/* Order Form */}
          <div>
            <h3 className="text-xl font-bold text-stone-900 mb-6">
              Detalhes de Entrega
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Nome do Estabelecimento
                  </label>
                  <input
                    required
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-stone-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none transition-all"
                    placeholder="ex: Churrascaria Bom Sabor" />

                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Pessoa de Contato
                  </label>
                  <input
                    required
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-stone-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none transition-all"
                    placeholder="João Silva" />

                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Telefone
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-stone-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none transition-all"
                    placeholder="(11) 98765-4321" />

                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    E-mail
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-stone-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none transition-all"
                    placeholder="pedidos@restaurante.com.br" />

                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Endereço de Entrega
                </label>
                <input
                  required
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-sm border border-stone-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none transition-all"
                  placeholder="Rua, número, bairro, cidade, CEP" />

              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Instruções Especiais (Opcional)
                </label>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 rounded-sm border border-stone-300 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none transition-all"
                  placeholder="Preferência de horário de entrega, solicitações específicas de corte..." />

              </div>

              <button
                type="submit"
                disabled={cart.length === 0 || isSubmitting}
                className={`w-full py-4 px-6 rounded-sm font-bold text-lg text-white transition-all ${cart.length === 0 || isSubmitting ? 'bg-stone-300 cursor-not-allowed' : 'bg-red-900 hover:bg-red-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'}`}>

                {isSubmitting ?
                'Processando...' :
                'Enviar Pedido ao Fabricante'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>);

}