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
          <h1 className="font-italiana text-7xl md:text-8xl lg:text-9xl text-warm-white mb-4 leading-none">
            Fiorani
          </h1>
          <p className="font-playfair text-xl md:text-2xl text-fiorani-gold font-medium mb-6">
            Cafés Especiais
          </p>
        </div>
        
        <p className="text-lg md:text-xl text-warm-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          Uma experiência única para apreciadores de café especiais e da culinária afetiva. 
          Descobra sabores únicos e momentos inesquecíveis.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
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
        
        {/* Additional showcase image */}
        <div className="max-w-2xl mx-auto">
          <img 
            src="/attached_assets/0BEBD982-8C80-4156-B5B3-9CB5210A263B_1_105_c_1750258005895.jpeg" 
            alt="Experiência premium da Fiorani Cafés Especiais" 
            className="rounded-2xl shadow-2xl w-full opacity-90 hover:opacity-100 transition-opacity duration-300"
          />
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="fas fa-chevron-down text-warm-white text-2xl"></i>
      </div>
    </section>
  );
}
