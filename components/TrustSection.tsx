
import React from 'react';
import { ShieldCheck, CheckCircle, Headphones } from 'lucide-react';

const TrustSection: React.FC = () => {
  return (
    <section id="seguranca" className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
            className="rounded-3xl shadow-2xl" 
            alt="Ambiente Seguro" 
          />
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl font-serif font-bold text-gray-900">Segurança de ponta a ponta</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Sua reputação é o seu maior bem. Por isso, a <span className="font-bold text-[#92A8D1]">Garantia MedRent</span> assegura que cada detalhe técnico e jurídico esteja em dia.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-green-100 p-2 h-fit rounded-full text-green-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Espaços Verificados</h4>
                <p className="text-gray-600 text-sm">Todos os locais seguem rigorosamente as normas da ANVISA.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-100 p-2 h-fit rounded-full text-blue-600">
                <CheckCircle size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Pagamentos Protegidos</h4>
                <p className="text-gray-600 text-sm">Transações criptografadas e liberação de valores após o check-in.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-coral/10 p-2 h-fit rounded-full text-coral">
                <Headphones size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Suporte 24h</h4>
                <p className="text-gray-600 text-sm">Time dedicado para resolver qualquer imprevisto na sua reserva.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
