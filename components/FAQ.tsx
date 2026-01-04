
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

// Explicitly typed as React.FC to handle internal React props like 'key'
const FAQItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button 
        className="w-full py-6 flex justify-between items-center text-left hover:text-[#92A8D1] transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-bold text-gray-900">{question}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && (
        <div className="pb-6 animate-in fade-in duration-300">
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Como funciona a responsabilidade técnica?",
      answer: "Cada clínica parceira possui seu próprio RT (Responsável Técnico) que garante a conformidade do local. O profissional locatário é responsável apenas pelo seu ato médico/procedimento individual, devendo possuir seu CRM/CRO ativo."
    },
    {
      question: "Os insumos básicos estão inclusos?",
      answer: "Sim! Lençol de papel, álcool 70%, descarte de perfurocortantes e recepção com água/café fazem parte do pacote básico de todas as salas verificadas MedRent."
    },
    {
      question: "Como cancelo uma reserva?",
      answer: "Cancelamentos feitos com até 48h de antecedência garantem reembolso integral. Após esse período, aplicamos uma taxa administrativa proporcional para compensar a indisponibilidade da sala para outros profissionais."
    },
    {
      question: "Quais especialidades podem usar as salas?",
      answer: "Médicos (todas as áreas), Dentistas, Biomédicos Estetas, Fisioterapeutas e Nutricionistas. Temos salas específicas com os equipamentos necessários para cada conselho profissional."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-serif font-bold text-gray-900 text-center mb-16">Dúvidas Frequentes</h2>
        <div className="bg-soft-gray p-8 rounded-3xl">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
