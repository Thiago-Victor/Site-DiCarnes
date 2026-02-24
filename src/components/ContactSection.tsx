import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Phone, Mail, Clock, ShoppingBag } from 'lucide-react';

const EMAILJS_CONFIG = {
  serviceId: 'service_qi45nud',
  templateId: 'template_spynba7',
  publicKey: 'IsOVqSunnO0sozmL9',
};

// Interface para os itens do pedido conforme seu print
interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

export function ContactSection() {
  // Dados do formulário conforme seu print (Detalhes de Entrega)
  const [formData, setFormData] = useState({
    establishment: '', // Nome do Estabelecimento
    contactPerson: '', // Pessoa de Contato
    phone: '',
    email: '',
    address: '',
    instructions: '',
  });

  // EXEMPLO de itens do carrinho (Você deve integrar com seu estado global/contexto)
  const [cartItems] = useState<CartItem[]>([
    { name: "Carne Moída Wagyu", price: 32.00, quantity: 1 },
    { name: "Barriga de Porco em Manta", price: 22.50, quantity: 1 },
    { name: "Magret de Pato", price: 42.00, quantity: 1 }
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const totalCartPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('idle');

    try {
      // Mapeamento exato para o seu template do EmailJS
      const templateParams = {
        name: formData.contactPerson,         // {{name}}
        order_id: `PED-${Math.floor(Math.random() * 10000)}`, // {{order_id}}
        email: formData.email,                // Para o Reply-To
        
        // O Template espera uma lista 'orders' para o loop {{#orders}}
        orders: cartItems.map(item => ({
          name: item.name,
          price: item.price.toFixed(2),
          units: item.quantity.toString()
        })),

        // Valores de custo conforme o print do template
        cost: {
          shipping: "0.00",
          tax: "0.00",
          total: totalCartPrice.toFixed(2)
        },

        // Campos extras para você adicionar no corpo do email no site
        establishment: formData.establishment,
        address: formData.address,
        instructions: formData.instructions
      };

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        EMAILJS_CONFIG.publicKey
      );

      setSubmitStatus('success');
      // Limpar campos se necessário
    } catch (error) {
      console.error("Erro ao enviar pedido:", error);
      setSubmitStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 bg-stone-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Complete Seu Pedido</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Lado Esquerdo: Resumo do Pedido */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center gap-2 mb-6 border-b pb-4">
              <ShoppingBag className="text-amber-800" />
              <h3 className="font-bold text-xl">Resumo do Pedido</h3>
            </div>
            
            <div className="space-y-4">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b pb-2">
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className="text-sm text-stone-500">R$ {item.price.toFixed(2)} / kg</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">x {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex justify-between items-center text-xl font-bold">
              <span>Total Estimado</span>
              <span className="text-amber-900">R$ {totalCartPrice.toFixed(2)}</span>
            </div>
          </div>

          {/* Lado Direito: Formulário de Entrega */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="font-bold text-lg mb-6">Detalhes de Entrega</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input name="establishment" placeholder="Nome do Estabelecimento" onChange={handleChange} required className="border p-3 rounded w-full" />
                <input name="contactPerson" placeholder="Pessoa de Contato" onChange={handleChange} required className="border p-3 rounded w-full" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input name="phone" placeholder="Telefone" onChange={handleChange} required className="border p-3 rounded w-full" />
                <input name="email" type="email" placeholder="E-mail" onChange={handleChange} required className="border p-3 rounded w-full" />
              </div>
              <input name="address" placeholder="Endereço de Entrega" onChange={handleChange} required className="border p-3 rounded w-full" />
              <textarea name="instructions" placeholder="Instruções Especiais (Opcional)" onChange={handleChange} rows={3} className="border p-3 rounded w-full"></textarea>
              
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-stone-800 text-white font-bold py-4 rounded hover:bg-stone-700 transition-colors disabled:bg-stone-400"
              >
                {isLoading ? 'Processando...' : 'Enviar Pedido ao Fabricante'}
              </button>

              {submitStatus === 'success' && <p className="text-green-600 font-bold text-center">✓ Pedido enviado com sucesso!</p>}
              {submitStatus === 'error' && <p className="text-red-600 font-bold text-center">✗ Erro ao enviar. Tente novamente.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}