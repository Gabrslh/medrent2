
import React, { useState } from 'react';
import { Star, MessageSquare, User, Building2, Send, CheckCircle, ShieldCheck } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  role: 'professional' | 'owner';
  content: string;
  rating: number;
  date: string;
  target: string;
}

const ReviewSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'clinics' | 'professionals'>('clinics');
  const [isReviewing, setIsReviewing] = useState(false);
  const [rating, setRating] = useState<Record<string, number>>({});
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const reviews: Review[] = [
    {
      id: '1',
      author: 'Dra. Beatriz Silva',
      role: 'professional',
      content: 'A unidade no Itaim apresenta conformidade absoluta. Equipamentos de estética calibrados e recepção altamente treinada para o acolhimento de pacientes de alto padrão.',
      rating: 5,
      date: 'há 2 dias',
      target: 'Clínica Health & Beauty'
    },
    {
      id: '2',
      author: 'Dr. Marcos Oliveira',
      role: 'owner',
      content: 'A Dra. Juliana demonstrou alto nível de profissionalismo e zeladoria com o espaço. Cumprimento rigoroso do protocolo de horários.',
      rating: 5,
      date: 'há 1 semana',
      target: 'Dra. Juliana Mendes'
    }
  ];

  const handleRating = (key: string, value: number) => {
    setRating(prev => ({ ...prev, [key]: value }));
  };

  const StarRating = ({ value, onSelect, label }: { value: number, onSelect?: (v: number) => void, label?: string }) => (
    <div className="flex flex-col gap-1.5">
      {label && <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={`cursor-pointer transition-all ${star <= value ? 'fill-blue-600 text-blue-600' : 'text-slate-200'}`}
            onClick={() => onSelect && onSelect(star)}
          />
        ))}
      </div>
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsReviewing(false);
      setRating({});
      setComment('');
    }, 3000);
  };

  return (
    <section id="avaliacoes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 leading-tight">Indicadores de <span className="text-blue-600">Excelência</span></h2>
            <p className="text-slate-600">A integridade operacional é garantida pelo feedback técnico de nossa comunidade de alta performance.</p>
          </div>
          
          <button 
            onClick={() => setIsReviewing(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-blue-600/10"
          >
            <ShieldCheck size={20} />
            Registrar Relatório Técnico
          </button>
        </div>

        {/* Custom Styled Tabs */}
        <div className="flex p-1.5 bg-slate-50 rounded-2xl w-fit mb-12 border border-slate-100">
          <button 
            onClick={() => setActiveTab('clinics')}
            className={`px-8 py-3 font-bold text-sm rounded-xl transition-all ${activeTab === 'clinics' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Auditoria de Infraestrutura
          </button>
          <button 
            onClick={() => setActiveTab('professionals')}
            className={`px-8 py-3 font-bold text-sm rounded-xl transition-all ${activeTab === 'professionals' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Auditoria de Conduta
          </button>
        </div>

        {/* Review List */}
        <div className="grid md:grid-cols-2 gap-10">
          {reviews
            .filter(r => (activeTab === 'clinics' ? r.role === 'professional' : r.role === 'owner'))
            .map((review) => (
              <div key={review.id} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 space-y-6 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 border border-slate-100">
                      {review.role === 'professional' ? <User size={28} /> : <Building2 size={28} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{review.author}</h4>
                      <p className="text-[10px] text-blue-600 font-bold uppercase tracking-[0.2em]">
                        {review.role === 'professional' ? 'Expert Audit' : 'User Verification'}
                      </p>
                    </div>
                  </div>
                  <div className="bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
                    <StarRating value={review.rating} />
                  </div>
                </div>
                <p className="text-slate-600 italic leading-relaxed text-lg">"{review.content}"</p>
                <div className="pt-6 flex justify-between items-center text-[11px] text-slate-400 border-t border-slate-200/50 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                    Target: {review.target}
                  </span>
                  <span>{review.date}</span>
                </div>
              </div>
            ))}
        </div>

        {/* Review Modal Simulator */}
        {isReviewing && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={() => setIsReviewing(false)} />
            <div className="bg-white rounded-[2.5rem] w-full max-w-2xl relative z-10 shadow-2xl overflow-hidden animate-in zoom-in duration-300 border border-white/20">
              {submitted ? (
                <div className="p-20 text-center space-y-6">
                  <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 border border-emerald-100">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-slate-900">Relatório Processado</h3>
                  <p className="text-slate-600 max-w-xs mx-auto">Seus dados técnicos foram integrados ao nosso protocolo de qualidade global.</p>
                </div>
              ) : (
                <>
                  <div className="bg-slate-900 p-10 text-white relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <ShieldCheck size={120} />
                    </div>
                    <h3 className="text-3xl font-serif font-bold relative z-10">Feedback Operacional</h3>
                    <p className="text-slate-400 mt-2 relative z-10">Contribua para o ecossistema de alta conformidade.</p>
                  </div>
                  <form onSubmit={handleSubmit} className="p-10 space-y-8">
                    <div className="grid sm:grid-cols-3 gap-8">
                      {activeTab === 'clinics' ? (
                        <>
                          <StarRating label="Sanitização" value={rating.limpeza || 0} onSelect={(v) => handleRating('limpeza', v)} />
                          <StarRating label="Funcionalidade" value={rating.equipamentos || 0} onSelect={(v) => handleRating('equipamentos', v)} />
                          <StarRating label="Logística" value={rating.localizacao || 0} onSelect={(v) => handleRating('localizacao', v)} />
                        </>
                      ) : (
                        <>
                          <StarRating label="Assiduidade" value={rating.pontualidade || 0} onSelect={(v) => handleRating('pontualidade', v)} />
                          <StarRating label="Profissionalismo" value={rating.profissionalismo || 0} onSelect={(v) => handleRating('profissionalismo', v)} />
                          <div />
                        </>
                      )}
                    </div>

                    <div className="space-y-3">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Observações Técnicas</label>
                      <textarea 
                        required
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Especifique detalhes sobre o cumprimento de normas ou performance..."
                        className="w-full h-36 px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-blue-600 focus:bg-white transition-all resize-none shadow-inner"
                      />
                    </div>

                    <div className="flex gap-4 justify-end pt-4">
                      <button 
                        type="button"
                        onClick={() => setIsReviewing(false)}
                        className="px-8 py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        Descartar
                      </button>
                      <button 
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-blue-600/10"
                      >
                        Enviar Dados
                        <Send size={18} />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewSection;