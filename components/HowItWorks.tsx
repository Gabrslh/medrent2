
import React from 'react';
import { Search, Calendar, Stethoscope } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Search size={32} />,
      title: "Mapeamento",
      desc: "Localize espaços por especialidade técnica e geolocalização estratégica para seus pacientes."
    },
    {
      icon: <Calendar size={32} />,
      title: "Agendamento",
      desc: "Selecione o período necessário e realize a transação em ambiente seguro e automatizado."
    },
    {
      icon: <Stethoscope size={32} />,
      title: "Performance",
      desc: "Sua única preocupação será o ato clínico. A infraestrutura e recepção operam sob nossa gestão."
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Fluxo Operacional</h2>
          <p className="text-gray-600">Eficiência administrativa em cada etapa do seu atendimento.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 -z-10" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-full bg-white border-4 border-soft-gray shadow-sm flex items-center justify-center text-[#92A8D1] group-hover:bg-[#92A8D1] group-hover:text-white transition-all duration-300 mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
