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
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-fiorani-green rounded-full flex items-center justify-center">
                <svg className="w-7 h-7 text-warm-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M2,21V19H20V21H2M20,8V5L18,5V8C18,10.28 16.54,12.19 14.58,12.8L16.93,18H14.93L12.75,13H9.25L7.07,18H5.07L7.42,12.8C5.46,12.19 4,10.28 4,8V5L2,5V8H2A2,2 0 0,0 4,10H6.5V19H8.5V10H15.5V19H17.5V10H20A2,2 0 0,0 22,8H22V5L20,5M6,8V6H18V8A2,2 0 0,1 16,10H8A2,2 0 0,1 6,8Z"/>
                </svg>
              </div>
              <div className="text-left">
                <div className="font-playfair text-xl font-bold text-fiorani-green">Fiorani</div>
                <div className="text-xs text-fiorani-brown -mt-1">Cafés Especiais</div>
              </div>
            </div>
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
