
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Activity } from 'lucide-react';

const clinicTypes = [
  {
    url: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1000",
    title: "Centros Cirúrgicos de Alta Complexidade",
    tag: "Protocolo Hospitalar"
  },
  {
    url: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=1000",
    title: "Suítes de Estética Avançada e Dermatologia",
    tag: "High-End Aesthetics"
  },
  {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
    title: "Consultórios Multidisciplinares Premium",
    tag: "Expert Consulting"
  },
  {
    url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1000",
    title: "Clínicas de Psicologia e Bem-estar Mental",
    tag: "Silent Spaces"
  }
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % clinicTypes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % clinicTypes.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + clinicTypes.length) % clinicTypes.length);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#F8FAFC]">
      {/* Refined gradient decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[700px] h-[700px] bg-blue-100/40 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white border border-slate-200 rounded-full shadow-sm text-xs font-bold text-blue-700 uppercase tracking-widest">
            <Activity size={14} />
            Gestão Estratégica de Infraestrutura
          </div>

          <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-[1.1] text-slate-900">
            A liberdade do <span className="text-blue-600">consultório sob demanda.</span>
          </h1>

          <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
            Elimine 100% dos seus custos fixos. Atenda seus pacientes nos endereços mais prestigiados do país com infraestrutura técnica completa e certificada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-600/20 hover:-translate-y-1">
              Encontrar Unidade
              <ArrowRight size={20} />
            </button>
            <button className="bg-white border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 text-slate-700 px-10 py-5 rounded-2xl font-bold transition-all flex items-center justify-center shadow-sm">
              Anunciar meu Espaço
            </button>
          </div>

          <div className="flex items-center gap-5 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <img 
                  key={i} 
                  src={`https://i.pravatar.cc/150?u=${i + 40}`} 
                  className="w-12 h-12 rounded-full border-4 border-white shadow-sm object-cover" 
                  alt="Expert" 
                />
              ))}
            </div>
            <div className="space-y-0.5">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>)}
              </div>
              <p className="text-sm text-slate-500 font-medium">
                Escolha de <span className="text-slate-900 font-bold">+800 especialistas</span>
              </p>
            </div>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000 group">
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] aspect-[4/3] bg-slate-200 border-8 border-white">
            {clinicTypes.map((clinic, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
              >
                <img 
                  src={clinic.url} 
                  className="w-full h-full object-cover transform transition-transform duration-[10s] scale-105" 
                  alt={clinic.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-12 right-10 text-right max-w-[80%] pointer-events-none">
                  <span className="inline-block px-4 py-1 bg-blue-600 text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-3 shadow-lg">
                    {clinic.tag}
                  </span>
                  <p className="text-2xl md:text-3xl font-serif font-bold text-white leading-tight">
                    {clinic.title}
                  </p>
                </div>
              </div>
            ))}

            {/* Pagination Indicators - Top position */}
            <div className="absolute top-10 right-10 flex gap-1.5 z-20">
              {clinicTypes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-10 bg-white' : 'w-2 bg-white/30'}`}
                />
              ))}
            </div>
          </div>

          {/* Carousel Controls - Moved to the borders for a subtle, high-end look */}
          <button 
            onClick={prevSlide} 
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 w-12 h-12 rounded-full bg-white shadow-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 active:scale-95"
            aria-label="Anterior"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button 
            onClick={nextSlide} 
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-30 w-12 h-12 rounded-full bg-white shadow-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 active:scale-95"
            aria-label="Próximo"
          >
            <ChevronRight size={20} />
          </button>
          
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-100/20 rounded-full blur-3xl -z-10" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
