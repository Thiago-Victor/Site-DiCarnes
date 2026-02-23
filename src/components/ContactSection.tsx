import React, { useState } from 'react';
import { Phone, Mail, Clock } from 'lucide-react';
import emailjs from '@emailjs/browser';

// ============================================
// CONFIGURAÇÃO DO EMAILJS - ALTERE AQUI
// ============================================
const EMAILJS_CONFIG = {
  serviceId: 'service_qi45nud',        // ID do serviço no EmailJS
  templateId: 'template_spynba7',      // ID do template no EmailJS (encontre em Email Templates)
  publicKey: 'IsOVqSunnO0sozmL9',         // Chave pública do EmailJS (encontre em Account)
};
// ============================================

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('idle');

    // Inicializa o EmailJS
    emailjs.init(EMAILJS_CONFIG.publicKey);

    try {
      console.log('Enviando email com os seguintes dados:', {
        serviceId: EMAILJS_CONFIG.serviceId,
        templateId: EMAILJS_CONFIG.templateId,
        formData: {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }
      });

      const response = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          name: formData.name,           // Nome do remetente ({{name}} no template)
          email: formData.email,          // Email do remetente ({{email}} no template)
          title: formData.subject,        // Assunto ({{title}} no template)
          message: formData.message,      // Mensagem ({{message}} no template)
          time: new Date().toLocaleString('pt-BR'), // Data/hora ({{time}} no template)
        },
        EMAILJS_CONFIG.publicKey
      );

      console.log('Email enviado com sucesso!', response);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Limpa a mensagem de sucesso após 5 segundos
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error: any) {
      console.error('❌ Erro detalhado ao enviar email:', error);
      console.error('Código do erro:', error?.code);
      console.error('Mensagem do erro:', error?.text || error?.message);
      console.error('Status HTTP:', error?.status);
      
      // Mensagem de erro mais específica
      let errorMessage = 'Erro ao enviar mensagem. ';
      if (error?.text) {
        errorMessage += error.text;
      } else if (error?.message) {
        errorMessage += error.message;
      } else {
        errorMessage += 'Verifique o console para mais detalhes.';
      }
      
      setSubmitStatus('error');
      
      // Limpa a mensagem de erro após 8 segundos (mais tempo para ler)
      setTimeout(() => setSubmitStatus('idle'), 8000);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section id="contact" className="py-24 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Info Side */}
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6">Fale Conosco</h2>
            <div className="w-24 h-1 bg-amber-600 mb-8"></div>
            <p className="text-stone-300 text-lg mb-10 leading-relaxed">
              Tem dúvidas sobre nossa origem, cronogramas de entrega ou cortes
              personalizados? Nossa equipe de especialistas em carnes está
              pronta para ajudá-lo.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-sm">
                  <Phone className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Suporte por Telefone</h4>
                  <p className="text-stone-400">+55 (85) 8834-0788</p>
                  <p className="text-sm text-stone-500">Seg-Sab, 8h - 18h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-sm">
                  <Mail className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Envie um E-mail</h4>
                  <p className="text-stone-400">vendas@dicarnes.com.br</p>
                  <p className="text-sm text-stone-500">
                    Respondemos em até 24 horas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-sm">
                  <Clock className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Horário de Atendimento</h4>
                  <p className="text-stone-400">
                    Segunda - Sexta: 8:00 - 18:00
                  </p>
                  <p className="text-stone-400">Sábado: 9:00 - 14:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-sm p-8 text-stone-900 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Envie uma Mensagem</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Seu Nome
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none"
                  placeholder="Nome" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none"
                  placeholder="email@exemplo.com.br" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Assunto
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none">
                  <option value="">Selecione um assunto</option>
                  <option value="Consulta Geral">Consulta Geral</option>
                  <option value="Nova Parceria">Nova Parceria</option>
                  <option value="Dúvida sobre Produtos">Dúvida sobre Produtos</option>
                  <option value="Problema com Pedido">Problema com Pedido</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-amber-600 outline-none"
                  placeholder="Como podemos ajudá-lo?">
                </textarea>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-amber-700 hover:bg-amber-600 disabled:bg-amber-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-sm transition-colors">
                {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
              
              {/* Mensagens de feedback */}
              {submitStatus === 'success' && (
                <div className="p-3 bg-green-100 border border-green-400 text-green-700 rounded-sm text-sm">
                  ✓ Mensagem enviada com sucesso! Entraremos em contato em breve.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-sm text-sm">
                  ✗ Erro ao enviar mensagem. Abra o console do navegador (F12) para ver detalhes ou entre em contato pelo telefone.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>);

}