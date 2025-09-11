import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Mensagem enviada!",
        description: "Obrigado pelo seu contato! Retornaremos em breve.",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-5xl md:text-6xl text-fiorani-green mb-6">
            Visite-nos
          </h2>
          <p className="text-fiorani-brown text-xl max-w-3xl mx-auto">
            Encontre-nos e viva uma experiência única. Estamos prontos para
            recebê-lo com carinho.
          </p>
          <div className="w-24 h-1 bg-fiorani-gold mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="bg-warm-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-fiorani-gold rounded-full flex items-center justify-center">
                    <i className="fas fa-map-marker-alt text-fiorani-green text-xl"></i>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-fiorani-green text-lg mb-2">
                    Localização
                  </h3>
                  <p className="text-fiorani-brown">
                    Av. Antonio Frederico, 2303
                    <br />
                    Jardim Universitário
                    <br />
                    Votuporanga, SP - CEP: 15503-450
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-warm-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-fiorani-gold rounded-full flex items-center justify-center">
                    <i className="fas fa-clock text-fiorani-green text-xl"></i>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-fiorani-green text-lg mb-2">
                    Horário de Funcionamento
                  </h3>
                  <div className="text-fiorani-brown space-y-1">
                    <p>Segunda a Sexta: 08h às 19:30h</p>
                    <p>Sábado: 08h às 18:30h</p>
                    <p>Feriados: 08h às 18:30h</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-warm-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-fiorani-gold rounded-full flex items-center justify-center">
                    <i className="fas fa-envelope text-fiorani-green text-xl"></i>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-fiorani-green text-lg mb-2">
                    Contato
                  </h3>
                  <div className="text-fiorani-brown space-y-1">
                    <p>fioranicafesespeciais@gmail.com</p>
                    <p>(17) 99747-7110</p>
                    <p>@fiorani.cafes.especiais</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-warm-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-playfair text-2xl text-fiorani-green mb-6">
              Entre em Contato
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-fiorani-brown font-medium mb-2"
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-fiorani-green/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-fiorani-gold focus:border-transparent"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-fiorani-brown font-medium mb-2"
                >
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-fiorani-green/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-fiorani-gold focus:border-transparent"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-fiorani-brown font-medium mb-2"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 border border-fiorani-green/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-fiorani-gold focus:border-transparent"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-fiorani-green hover:bg-fiorani-gold hover:text-fiorani-green text-warm-white py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
