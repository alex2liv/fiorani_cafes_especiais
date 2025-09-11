export default function About() {
  return (
    <section id="about" className="py-20 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-5xl md:text-6xl text-fiorani-green mb-6">
            Nossa História
          </h2>
          <div className="w-24 h-1 bg-fiorani-gold mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="font-playfair text-3xl text-fiorani-green mb-4">
              O Início
            </h3>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              A Fiorani Cafés Especiais nasceu da paixão por café e do desejo de
              oferecer uma experiência única aos apreciadores de café especiais
              e da culinária afetiva relacionada a essa bebida tão amada.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              A história começou quando o casal Tati e Fábio Fiorani decidiram
              abrir um negócio que explorasse os sabores que só um grão de café
              podem oferecer atrelado a um cardápio que oferecesse uma
              perspectiva única e criativa para a culinária da cafeteria.
            </p>
          </div>
          <div className="relative bg-soft-gray rounded-2xl p-6 min-h-[500px] max-h-[600px] max-w-md mx-auto flex items-center justify-center">
            <img
              src="/attached_assets/IMG_6075_1750257024789.jpeg"
              alt="Tati e Fábio Fiorani - Fundadores da Fiorani Cafés Especiais"
              className="rounded-2xl shadow-2xl w-full h-auto object-contain max-h-80"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-fiorani-gold rounded-full opacity-20"></div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-fiorani-gold/90 text-fiorani-green px-6 py-3 rounded-lg text-center">
              <p className="font-medium whitespace-nowrap">
                Tati e Fábio Fiorani
              </p>
              <p className="text-sm opacity-90">Fundadores</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Coffee brewing process"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-fiorani-green rounded-full opacity-20"></div>
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <h3 className="font-playfair text-3xl text-fiorani-green mb-4">
              Expertise & Paixão
            </h3>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Fábio Fiorani foi o primeiro classificador e degustador de café da
              região, formado no IBC-Instituto Brasileiro do Café, extinto em
              1990. Hoje é o barista e o mestre de torra da cafeteria. Alias, a
              micro torrefação instalada no fundo da loja foi um dos pontos
              altos da jornada.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Com um cuidado especial, as torras desenvolvidas na cafeteria
              procuram realçar os sabores e aromas únicos de cada lote de café e
              proporcionar aos clientes maravilhosas experiências sensoriais.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="font-playfair text-3xl text-fiorani-green mb-4">
              Nosso Ambiente
            </h3>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Nossa cafeteria foi cuidadosamente projetada para oferecer um
              ambiente acolhedor e sofisticado, onde cada detalhe reflete nossa
              paixão pelo café especial e pela hospitalidade.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Com decoração que combina elegância clássica e conforto moderno,
              criamos o espaço perfeito para momentos especiais, seja para um
              café matinal, reunião de negócios ou encontro entre amigos.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              O verde escuro que permeia nosso ambiente não é apenas uma escolha
              estética, mas representa nossa conexão profunda com a natureza e a
              origem dos nossos grãos especiais.
            </p>
          </div>
          <div className="relative">
            <img
              src="/attached_assets/salao%20direcao%20porta%20noite_1750257102904.png"
              alt="Interior da Fiorani Cafés Especiais - Ambiente acolhedor e sofisticado"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-fiorani-brown rounded-full opacity-20"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6 order-2 lg:order-1">
            <h3 className="font-playfair text-3xl text-fiorani-green mb-4">
              Workspace Ideal
            </h3>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Está à procura de um lugar ideal para trabalhar enquanto saboreia
              um delicioso café? Nossa cafeteria oferece o ambiente perfeito
              para produtividade e inspiração.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Com mesas confortáveis, wifi de qualidade e um ambiente tranquilo,
              você pode transformar sua pausa para o café em momentos produtivos
              de trabalho ou estudo.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Nosso espaço foi pensado para acolher tanto momentos de
              relaxamento quanto de concentração, sempre acompanhados pelos
              melhores cafés especiais da região.
            </p>
          </div>
          <div className="relative order-1 lg:order-2">
            <img
              src="/attached_assets/05ADCC26-09F3-46A3-97ED-95D15AB45A12_1_105_c_1750257799708.jpeg"
              alt="Espaço ideal para trabalhar na Fiorani Cafés Especiais"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-fiorani-gold rounded-full opacity-20"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative">
            <img
              src="/attached_assets/0FD2B75E-F5E3-459D-B8B6-0D6D987E9909_1_105_c_1750257859253.jpeg"
              alt="Cantinho especial para escolher e relaxar na Fiorani"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-fiorani-green rounded-full opacity-20"></div>
          </div>
          <div className="space-y-6">
            <h3 className="font-playfair text-3xl text-fiorani-green mb-4">
              Cantinho Especial
            </h3>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Criamos um cantinho especial para você escolher qual café irá
              levar ou mesmo relaxar enquanto o marido ou a esposa escolhe entre
              diversas coisas relacionadas ao café.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Este espaço acolhedor foi pensado para proporcionar momentos de
              tranquilidade e descoberta, onde você pode explorar nossa
              variedade de produtos com calma e conforto.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              É o local perfeito para casais que querem compartilhar a
              experiência de descobrir novos sabores, cada um no seu próprio
              ritmo, em um ambiente que convida à contemplação.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="font-playfair text-3xl text-fiorani-green mb-4">
              Aconchegante & Elegante
            </h3>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Nosso ambiente combina perfeitamente o aconchego de um lar com a
              elegância de um espaço sofisticado, criando a atmosfera ideal para
              momentos especiais.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              Cada detalhe foi cuidadosamente pensado para proporcionar conforto
              e beleza, desde a iluminação suave até os acabamentos refinados
              que complementam nossa paixão pelo café especial.
            </p>
            <p className="text-fiorani-brown text-lg leading-relaxed text-justify">
              É um lugar onde você se sente em casa, mas com toda a sofisticação
              que uma experiência premium de café merece.
            </p>
          </div>
          <div className="relative">
            <img
              src="/attached_assets/2FD25D01-9F0F-45A2-9461-FA9D483818FF_1_105_c_1750257951573.jpeg"
              alt="Ambiente aconchegante e elegante da Fiorani Cafés Especiais"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-fiorani-brown rounded-full opacity-20"></div>
          </div>
        </div>

        <div className="bg-fiorani-green rounded-3xl p-12 text-center">
          <h3 className="font-playfair text-3xl text-warm-white mb-6">
            Nosso Compromisso
          </h3>
          <p className="text-warm-white/90 text-lg leading-relaxed max-w-4xl mx-auto">
            Hoje, a Fiorani é mais do que uma marca de café: é uma comunidade de
            apaixonados que compartilham a mesma missão: celebrar a arte do café
            e promover uma experiência que vai além do simples ato de beber.
            Cada xícara de Fiorani acompanhada de clássicos franceses, lanches e
            outras guloseimas do nosso cardápio é um convite para descobrir
            novos sabores e histórias, sempre com um toque especial de carinho e
            dedicação.
          </p>
        </div>
      </div>
    </section>
  );
}
