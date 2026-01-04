
import React from 'react';
import { ShieldCheck, Trash2, Wind, Users, Sparkles, Activity } from 'lucide-react';

const TechnicalFilters: React.FC = () => {
  const filters = [
    { icon: <ShieldCheck />, label: "Alvará Sanitário Vigente" },
    { icon: <Trash2 />, label: "Protocolo de Resíduos Biológicos" },
    { icon: <Wind />, label: "Sistema de Climatização Hospitalar" },
    { icon: <Users />, label: "Front-desk Especializado" },
    { icon: <Activity />, label: "Equipamentos de suporte à vida" },
    { icon: <Sparkles />, label: "Ambientes para Pequenos Procedimentos" },
  ];

  return (
    <section className="py-24 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Padrões de Excelência</h2>
          <p className="text-gray-600">Diferente de espaços compartilhados genéricos, nossa curadoria é 100% voltada para o rigor normativo da saúde.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {filters.map((f, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-transform group">
              <div className="p-3 rounded-xl bg-[#92A8D1]/10 text-[#92A8D1] group-hover:bg-[#92A8D1] group-hover:text-white transition-colors">
                {f.icon}
              </div>
              <span className="text-sm font-semibold text-gray-800 leading-tight">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalFilters;
