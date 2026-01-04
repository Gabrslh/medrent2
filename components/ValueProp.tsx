
import React from 'react';
import { Clock, Filter, MapPin, TrendingUp, Calendar, ShieldCheck } from 'lucide-react';

const ValueProp: React.FC = () => {
  return (
    <section id="diferenciais" className="py-24 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Soluções para todos os lados</h2>
          <p className="text-gray-600">Conectamos excelência profissional a espaços ociosos de alto padrão.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* For Professionals */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="mb-8">
              <span className="bg-[#92A8D1]/10 text-[#92A8D1] px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">Para o Profissional</span>
              <h3 className="text-2xl font-bold mt-4 text-gray-900">Expanda sua agenda sem amarras</h3>
            </div>
            <ul className="space-y-6">
              {[
                { icon: <Clock className="text-[#92A8D1]" />, title: "Flexibilidade total", desc: "Reserve por hora ou turno de acordo com sua demanda real." },
                { icon: <Filter className="text-[#92A8D1]" />, title: "Filtros avançados", desc: "Autoclave, Maca Elétrica, Laser e Alvará Sanitário garantidos." },
                { icon: <MapPin className="text-[#92A8D1]" />, title: "Localizações premium", desc: "Endereços que transmitem autoridade e valorizam sua consulta." }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* For Owners */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="mb-8">
              <span className="bg-[#FF7F50]/10 text-[#FF7F50] px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">Para o Dono da Clínica</span>
              <h3 className="text-2xl font-bold mt-4 text-gray-900">Rentabilize seus m² ociosos</h3>
            </div>
            <ul className="space-y-6">
              {[
                { icon: <TrendingUp className="text-[#FF7F50]" />, title: "Transforme vácuo em lucro", desc: "Monetize horários em que suas salas ficam vazias." },
                { icon: <Calendar className="text-[#FF7F50]" />, title: "Gestão automatizada", desc: "Agenda e pagamentos integrados sem dor de cabeça administrativa." },
                { icon: <ShieldCheck className="text-[#FF7F50]" />, title: "Segurança total", desc: "Seguro contra danos e curadoria rigorosa de profissionais." }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;
