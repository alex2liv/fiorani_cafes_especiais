import { useState, useEffect } from "react";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHeroSection, setIsHeroSection] = useState(true);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("home");
      if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        const scrollY = window.scrollY;

        // Se estiver na seção Hero (primeiros 90% da altura da seção)
        setIsHeroSection(scrollY < heroHeight * 0.9);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Classes dinâmicas baseadas na seção
  const navClasses = isHeroSection
    ? "fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm"
    : "fixed top-0 left-0 right-0 z-50 bg-fiorani-green/95 backdrop-blur-md border-b border-fiorani-gold/20";

  const menuItemClasses = isHeroSection
    ? "text-white hover:text-fiorani-gold transition-colors duration-300 font-medium drop-shadow-lg"
    : "text-white hover:text-fiorani-gold transition-colors duration-300 font-medium";

  const mobileButtonClasses = isHeroSection
    ? "text-white hover:text-fiorani-gold"
    : "text-white hover:text-fiorani-gold";

  const mobileMenuClasses = isHeroSection
    ? "md:hidden bg-black/80 backdrop-blur-md border-t border-white/20"
    : "md:hidden bg-fiorani-green/95 backdrop-blur-md border-t border-fiorani-gold/20";

  const mobileItemClasses = isHeroSection
    ? "block px-3 py-2 text-white hover:text-fiorani-gold transition-colors w-full text-left"
    : "block px-3 py-2 text-white hover:text-fiorani-gold transition-colors w-full text-left";

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            <img
              src="/attached_assets/fiorani sem fundo_1750259909452.png"
              alt="Fiorani Cafés Especiais"
              className="h-16 w-auto"
            />
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className={menuItemClasses}
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={menuItemClasses}
              >
                Sobre Nós
              </button>
              <button
                onClick={() => scrollToSection("products")}
                className={menuItemClasses}
              >
                Café Torrado
              </button>
              <button
                onClick={() => scrollToSection("menu")}
                className={menuItemClasses}
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={menuItemClasses}
              >
                Contato
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={mobileButtonClasses}
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={mobileMenuClasses}>
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => scrollToSection("home")}
              className={mobileItemClasses}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={mobileItemClasses}
            >
              Sobre Nós
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className={mobileItemClasses}
            >
              Café Torrado
            </button>
            <button
              onClick={() => scrollToSection("menu")}
              className={mobileItemClasses}
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={mobileItemClasses}
            >
              Contato
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
