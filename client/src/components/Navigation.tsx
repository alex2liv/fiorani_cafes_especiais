import { useState } from "react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-white/95 backdrop-blur-md border-b border-fiorani-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
            <img 
              src="/attached_assets/fiorani sem fundo_1750259909452.png" 
              alt="Fiorani Cafés Especiais" 
              className="h-16 w-auto"
            />
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-fiorani-green hover:text-fiorani-gold transition-colors duration-300 font-medium"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-fiorani-green hover:text-fiorani-gold transition-colors duration-300 font-medium"
              >
                Sobre Nós
              </button>
              <button 
                onClick={() => scrollToSection('products')}
                className="text-fiorani-green hover:text-fiorani-gold transition-colors duration-300 font-medium"
              >
                Café Torrado
              </button>
              <button 
                onClick={() => scrollToSection('menu')}
                className="text-fiorani-green hover:text-fiorani-gold transition-colors duration-300 font-medium"
              >
                Menu
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-fiorani-green hover:text-fiorani-gold transition-colors duration-300 font-medium"
              >
                Contato
              </button>
            </div>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-fiorani-green"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-warm-white border-t border-fiorani-green/10">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button 
              onClick={() => scrollToSection('home')}
              className="block px-3 py-2 text-fiorani-green hover:text-fiorani-gold transition-colors w-full text-left"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block px-3 py-2 text-fiorani-green hover:text-fiorani-gold transition-colors w-full text-left"
            >
              Sobre Nós
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="block px-3 py-2 text-fiorani-green hover:text-fiorani-gold transition-colors w-full text-left"
            >
              Café Torrado
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="block px-3 py-2 text-fiorani-green hover:text-fiorani-gold transition-colors w-full text-left"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block px-3 py-2 text-fiorani-green hover:text-fiorani-gold transition-colors w-full text-left"
            >
              Contato
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
