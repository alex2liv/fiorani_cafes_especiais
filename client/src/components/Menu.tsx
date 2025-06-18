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
          <p className="text-fiorani-brown text-xl max-w-3xl mx-auto">
            Experimente nossa culinária afetiva que complementa perfeitamente nossos cafés especiais.
          </p>
          <div className="w-24 h-1 bg-fiorani-gold mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bebidas */}
          <div className="bg-soft-gray rounded-3xl p-8">
            <div className="flex items-center mb-8">
              <i className="fas fa-coffee text-fiorani-gold text-3xl mr-4"></i>
              <h3 className="font-playfair text-3xl text-fiorani-green">Bebidas Especiais</h3>
            </div>
            
            <div className="space-y-6">
              {beverages.map((item, index) => (
                <div key={index} className="flex justify-between items-start border-b border-fiorani-green/20 pb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-fiorani-green text-lg">{item.name}</h4>
                    <p className="text-fiorani-brown text-sm">{item.description}</p>
                  </div>
                  <span className="text-fiorani-gold font-semibold text-lg ml-4">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Acompanhamentos */}
          <div className="bg-fiorani-green rounded-3xl p-8 text-warm-white">
            <div className="flex items-center mb-8">
              <i className="fas fa-cookie-bite text-fiorani-gold text-3xl mr-4"></i>
              <h3 className="font-playfair text-3xl">Acompanhamentos</h3>
            </div>
            
            <div className="space-y-6">
              {food.map((item, index) => (
                <div key={index} className="flex justify-between items-start border-b border-warm-white/20 pb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-warm-white text-lg">{item.name}</h4>
                    <p className="text-warm-white/80 text-sm">{item.description}</p>
                  </div>
                  <span className="text-fiorani-gold font-semibold text-lg ml-4">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
