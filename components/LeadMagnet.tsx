
import React, { useState } from 'react';
import { Sparkles, Check } from 'lucide-react';

const LeadMagnet: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-[#1a1a1a] text-white overflow-hidden relative">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#92A8D1]/10 rounded-full blur-[120px] -z-0" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full text-coral font-bold text-sm mb-8">
          <Sparkles size={16} />
          Oportunidade Limitada
        </div>
        
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
          Seja um dos primeiros e ganhe <span className="text-coral">20% de desconto</span>
        </h2>
        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Estamos selecionando os primeiros profissionais para a Lista VIP. Garanta o desconto nas suas primeiras 3 locações e acesso antecipado.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input 
              required 
              type="text" 
              placeholder="Nome completo" 
              className="flex-1 px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-[#92A8D1] transition-all" 
            />
            <input 
              required 
              type="email" 
              placeholder="E-mail" 
              className="flex-1 px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-[#92A8D1] transition-all" 
            />
            <button className="bg-coral hover:bg-[#ff6a33] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-coral/20 active:scale-95 whitespace-nowrap">
              Entrar na Lista VIP
            </button>
          </form>
        ) : (
          <div className="bg-white/10 p-8 rounded-3xl border border-white/20 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Inscrição confirmada!</h3>
            <p className="text-gray-400">Em breve entraremos em contato com seus acessos.</p>
          </div>
        )}
        
        <p className="mt-8 text-sm text-gray-500">Prometemos não enviar spam. Seus dados estão seguros conosco.</p>
      </div>
    </section>
  );
};

export default LeadMagnet;
