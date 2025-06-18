export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-fiorani-green text-warm-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <div className="font-italiana text-4xl mb-4">
              Fiorani
              <span className="text-base font-inter ml-2 text-fiorani-gold">Cafés Especiais</span>
            </div>
            <p className="text-warm-white/80 text-lg mb-6 max-w-md">
              Uma experiência única para apreciadores de café especiais e da culinária afetiva.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/fioranicafes" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-fiorani-gold text-fiorani-green rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="https://facebook.com/fioranicafes" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-fiorani-gold text-fiorani-green rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <i className="fab fa-facebook"></i>
              </a>
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-fiorani-gold text-fiorani-green rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-warm-white/80 hover:text-fiorani-gold transition-colors"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('products')}
                  className="text-warm-white/80 hover:text-fiorani-gold transition-colors"
                >
                  Café Torrado
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('menu')}
                  className="text-warm-white/80 hover:text-fiorani-gold transition-colors"
                >
                  Menu
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-warm-white/80 hover:text-fiorani-gold transition-colors"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <ul className="space-y-2 text-warm-white/80">
              <li>Rua das Flores, 123</li>
              <li>Centro - São Paulo, SP</li>
              <li>(11) 9999-9999</li>
              <li>fioranicafesespeciais@gmail.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-warm-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-warm-white/60 text-sm">
            © 2024 Fiorani Cafés Especiais LTDA. Todos os direitos reservados.
          </p>
          <p className="text-warm-white/60 text-sm">
            CNPJ: 57.752.281/0001-56
          </p>
        </div>
      </div>
    </footer>
  );
}
