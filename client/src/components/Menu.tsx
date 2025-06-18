export default function Menu() {
  const beverages = [
    {
      name: "Espresso Fiorani",
      description: "Blend signature com notas de chocolate",
      price: "R$ 8,90"
    },
    {
      name: "Cappuccino Artesanal",
      description: "Com leite vaporizado e arte latte",
      price: "R$ 12,90"
    },
    {
      name: "V60 Pour Over",
      description: "Método de extração que realça origem",
      price: "R$ 15,90"
    },
    {
      name: "Cold Brew Premium",
      description: "Extração a frio por 12 horas",
      price: "R$ 13,90"
    }
  ];

  const food = [
    {
      name: "Croissant Francês",
      description: "Massa folhada artesanal com manteiga",
      price: "R$ 9,90"
    },
    {
      name: "Torta de Laranja",
      description: "Receita da família com toque especial",
      price: "R$ 12,90"
    },
    {
      name: "Sanduíche Gourmet",
      description: "Pão artesanal com ingredientes selecionados",
      price: "R$ 16,90"
    },
    {
      name: "Bolo de Fubá",
      description: "Tradicional com erva-doce e cobertura",
      price: "R$ 8,90"
    }
  ];

  return (
    <section id="menu" className="py-20 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-5xl md:text-6xl text-fiorani-green mb-6">Menu da Cafeteria</h2>
          <p className="text-fiorani-brown text-xl max-w-3xl mx-auto mb-8">
            Experimente nossa culinária afetiva que complementa perfeitamente nossos cafés especiais.
          </p>
          
          {/* Live Coffee Extraction Section */}
          <div className="bg-fiorani-green/5 rounded-3xl p-8 max-w-5xl mx-auto mb-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="font-playfair text-3xl text-fiorani-green mb-4">Extração ao Vivo</h3>
                <p className="text-fiorani-brown text-lg leading-relaxed mb-4">
                  O café é extraído ali na sua frente, proporcionando uma experiência única 
                  onde você pode acompanhar todo o processo artesanal.
                </p>
                <p className="text-fiorani-brown leading-relaxed">
                  Observe a precisão e o cuidado em cada etapa da preparação, desde a moagem 
                  até a extração perfeita que realça todos os aromas e sabores únicos.
                </p>
              </div>
              <div className="relative">
                <img 
                  src="/attached_assets/2DC5B475-0DF4-4CAC-8D75-2A0C93441995_1_105_c_1750258050764.jpeg" 
                  alt="Extração de café ao vivo na Fiorani" 
                  className="rounded-2xl shadow-2xl w-full h-64 object-cover"
                />
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-fiorani-gold rounded-full opacity-20"></div>
              </div>
            </div>
          </div>
          
          <div className="w-24 h-1 bg-fiorani-gold mx-auto"></div>
        </div>

        {/* Cardápio Oficial */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="font-playfair text-3xl text-fiorani-green mb-4">Cardápio Oficial</h3>
            <p className="text-fiorani-brown">Confira nosso cardápio completo</p>
          </div>
          
          <div className="flex justify-center">
            <embed 
              src="/attached_assets/CARDÁPIO FIORANI_1750260454662.pdf"
              type="application/pdf"
              className="w-full h-96 md:h-[600px] rounded-lg shadow-lg"
            />
          </div>
          
          <div className="mt-6 text-center">
            <a 
              href="/attached_assets/CARDÁPIO FIORANI_1750260454662.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-fiorani-green text-warm-white rounded-full hover:bg-fiorani-green/90 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
              </svg>
              Baixar Cardápio Completo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
