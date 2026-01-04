
import React from 'react';

const PainSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-10 leading-tight">
          Sua eficiência clínica depende da <span className="text-blue-600">agilidade financeira.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-16 text-left mt-16">
          <div className="space-y-5">
            <h3 className="text-2xl font-bold text-slate-900 border-l-4 border-slate-200 pl-6">Rigidez da Gestão Tradicional</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              Investimentos imobilizados em obras e manutenção técnica drenam seu fluxo de caixa. Estruturas ociosas de condomínio e recepção reduzem drasticamente sua margem operacional.
            </p>
          </div>
          <div className="space-y-5">
            <h3 className="text-2xl font-bold text-blue-600 border-l-4 border-blue-600 pl-6">Agilidade com a MedRent</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              Converta custos fixos em variáveis e pague apenas pelo tempo de uso efetivo. Obtenha liberdade geográfica para atender onde seu paciente está, com agilidade e zero burocracia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainSection;