
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#92A8D1] rounded flex items-center justify-center">
                <span className="text-white font-bold">M</span>
              </div>
              <span className="text-xl font-bold text-gray-900">MedRent</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Redefinindo o acesso a espaços de saúde e estética através da economia compartilhada.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Plataforma</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#92A8D1]">Como funciona</a></li>
              <li><a href="#" className="hover:text-[#92A8D1]">Para Profissionais</a></li>
              <li><a href="#" className="hover:text-[#92A8D1]">Para Clínicas</a></li>
              <li><a href="#" className="hover:text-[#92A8D1]">Preços</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Suporte</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#92A8D1]">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-[#92A8D1]">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-[#92A8D1]">Privacidade</a></li>
              <li><a href="#" className="hover:text-[#92A8D1]">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Redes Sociais</h4>
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-soft-gray hover:bg-[#92A8D1] hover:text-white flex items-center justify-center transition-all cursor-pointer">
                  <span className="text-xs font-bold">IG</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © 2024 MedRent Marketplace Ltda. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/ANVISA_Logo.svg/1200px-ANVISA_Logo.svg.png" className="h-6 opacity-30 grayscale filter" alt="Anvisa" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
