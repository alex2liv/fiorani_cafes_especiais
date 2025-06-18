export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-fiorani-green via-fiorani-brown to-fiorani-green opacity-80"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/attached_assets/salao%20direcao%20porta%20noite_1750257102904.png')"
        }}
      ></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex justify-center mb-4">
            <img 
              src="/attached_assets/aad6fba4-cff1-44b8-8ba3-4a0525cc5994 (1)_1750261033703.png" 
              alt="Fiorani Cafés Especiais" 
              className="h-64 md:h-80 lg:h-96 w-auto"
            />
          </div>
        </div>
        
        <p className="text-lg md:text-xl text-warm-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          Uma experiência única para apreciadores de café especiais e da culinária afetiva. 
          Descobra sabores únicos e momentos inesquecíveis.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => scrollToSection('products')}
            className="bg-fiorani-gold hover:bg-fiorani-gold/90 text-fiorani-green px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Nossos Cafés
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="border-2 border-warm-white text-warm-white hover:bg-warm-white hover:text-fiorani-green px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
          >
            Visite Nossa Cafeteria
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="fas fa-chevron-down text-warm-white text-2xl"></i>
      </div>
    </section>
  );
}
