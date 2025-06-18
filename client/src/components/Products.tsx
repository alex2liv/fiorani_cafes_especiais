import { useState } from "react";

export default function Products() {
  const [addedToCart, setAddedToCart] = useState<{ [key: string]: boolean }>({});

  const handleAddToCart = (productId: string) => {
    setAddedToCart(prev => ({ ...prev, [productId]: true }));
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [productId]: false }));
    }, 2000);
  };

  const products = [
    {
      id: "blend-premium",
      name: "Blend Premium",
      description: "Notas de chocolate e caramelo com final prolongado. Torra média para equilibrio perfeito.",
      price: "R$ 28,90",
      weight: "250g",
      badge: "Especial",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    },
    {
      id: "cerrado-mineiro",
      name: "Cerrado Mineiro",
      description: "Notas frutadas com acidez equilibrada. Processo natural que realça doçura natural.",
      price: "R$ 32,90",
      weight: "250g",
      badge: "Origem Única",
      image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    },
    {
      id: "reserva-especial",
      name: "Reserva Especial",
      description: "Microlote de fazenda selecionada. Notas complexas de flores e frutas vermelhas.",
      price: "R$ 45,90",
      weight: "250g",
      badge: "Exclusivo",
      image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    }
  ];

  return (
    <section id="products" className="py-20 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-5xl md:text-6xl text-fiorani-green mb-6">Cafés Torrados</h2>
          <p className="text-fiorani-brown text-xl max-w-3xl mx-auto mb-6">
            Descubra nossa seleção premium de cafés especiais, torrados com expertise e paixão 
            pelo especialista Fábio Fiorani para entregar experiências sensoriais únicas.
          </p>
          <div className="bg-fiorani-green/5 rounded-2xl p-6 max-w-4xl mx-auto mb-8">
            <div className="flex items-center justify-center mb-4">
              <img 
                src="/attached_assets/6A9313D5-0A3F-4518-BD8C-F85746DCEF7B_1_105_c_1750258084718.jpeg" 
                alt="Fábio Fiorani cheirando café - Especialista em Torra" 
                className="w-20 h-20 rounded-full object-cover mr-4"
              />
              <div className="text-left">
                <h3 className="font-semibold text-fiorani-green text-lg">Fábio Fiorani</h3>
                <p className="text-fiorani-brown text-sm">Especialista em Torra & Barista</p>
                <p className="text-fiorani-brown text-sm">Primeiro classificador e degustador da região</p>
              </div>
            </div>
            <p className="text-fiorani-brown text-center mb-6">
              Ele emprega todo o seu vasto conhecimento e amor pelo café para realizar torras que 
              realçam os sabores únicos e aromas especiais de cada grão.
            </p>
            
            {/* Video section - Fábio roasting process */}
            <div className="bg-white rounded-xl p-4">
              <h4 className="font-semibold text-fiorani-green mb-3 text-center">Processo de Torra Artesanal</h4>
              <div className="relative rounded-lg overflow-hidden shadow-lg">
                <video 
                  className="w-full h-auto rounded-lg"
                  controls
                  muted
                  preload="metadata"
                >
                  <source src="/attached_assets/WhatsApp Video 2025-06-18 at 12.16.46 PM_1750259836467.mp4" type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-fiorani-green/80 to-transparent p-4">
                  <p className="text-warm-white text-sm font-medium">
                    Fábio verificando o ponto ideal da torra
                  </p>
                </div>
              </div>
              <p className="text-fiorani-brown text-center text-sm mt-3">
                Observe a precisão e expertise do Fábio no processo artesanal de torra
              </p>
            </div>
          </div>
          <div className="w-24 h-1 bg-fiorani-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product) => (
            <div key={product.id} className="bg-warm-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-64 bg-gradient-to-br from-fiorani-brown to-fiorani-green relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-fiorani-gold text-fiorani-green px-3 py-1 rounded-full text-sm font-semibold">
                  {product.badge}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-2xl text-fiorani-green mb-3">{product.name}</h3>
                <p className="text-fiorani-brown text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-fiorani-gold font-semibold text-lg">{product.price}</span>
                  <span className="text-fiorani-brown text-sm">{product.weight}</span>
                </div>
                <button 
                  onClick={() => handleAddToCart(product.id)}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                    addedToCart[product.id] 
                      ? 'bg-fiorani-gold text-fiorani-green' 
                      : 'bg-fiorani-green hover:bg-fiorani-gold hover:text-fiorani-green text-warm-white'
                  }`}
                >
                  {addedToCart[product.id] ? 'Adicionado!' : 'Adicionar ao Carrinho'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Coffee Roasting Process Section */}
        <div className="bg-fiorani-green rounded-3xl p-12 mb-16">
          <div className="text-center mb-12">
            <h3 className="font-playfair text-4xl text-warm-white mb-4">Processo de Torra Artesanal</h3>
            <p className="text-warm-white/90 text-lg max-w-3xl mx-auto">
              Conheça o processo cuidadoso e especializado que transforma cada grão em uma experiência única de sabor.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative group">
              <img 
                src="/attached_assets/BDD0E48C-68AE-40AD-ABDF-FC72DFA3A881_1_105_c_1750257717705.jpeg" 
                alt="Processo de torra artesanal dos grãos de café" 
                className="rounded-2xl shadow-2xl w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-fiorani-green/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <div className="relative group">
              <img 
                src="/attached_assets/7E16B5DC-5B07-405D-8DE6-C2C278EA4814_1_105_c_1750257722598.jpeg" 
                alt="Grãos de café sendo torrados com precisão" 
                className="rounded-2xl shadow-2xl w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-fiorani-gold/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-warm-white/90 text-lg max-w-4xl mx-auto">
              Com precisão e dedicação, cada lote é torrado no ponto exato para revelar as características 
              únicas de origem, corpo e aroma que fazem dos nossos cafés uma experiência sensorial inesquecível.
            </p>
          </div>
        </div>

        <div className="text-center">
          <button className="bg-fiorani-gold hover:bg-fiorani-green hover:text-warm-white text-fiorani-green px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            Ver Todos os Cafés
          </button>
        </div>
      </div>
    </section>
  );
}
