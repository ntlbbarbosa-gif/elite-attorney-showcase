import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "O escritório Monteiro & Associados foi fundamental na reestruturação societária da nossa empresa. Profissionalismo e atenção aos detalhes exemplares.",
    name: "Carlos Eduardo Santos",
    title: "CEO, Grupo Santos Empreendimentos",
  },
  {
    text: "Excelente atendimento e resultados acima das expectativas. A equipe é extremamente competente e acessível.",
    name: "Mariana Oliveira",
    title: "Diretora Jurídica, Tech Solutions",
  },
  {
    text: "Confio plenamente na assessoria do escritório há mais de 10 anos. São parceiros estratégicos do nosso negócio.",
    name: "Roberto Campos",
    title: "Sócio-Diretor, Campos & Filhos Ltda",
  },
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 bg-navy">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="divider-gold mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-semibold text-gold-light mb-4">
            Depoimentos
          </h2>
          <p className="text-gold-light/50 max-w-2xl mx-auto">
            O que nossos clientes dizem sobre nossa atuação.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-navy-light/50 border border-navy-light rounded-lg p-8 relative"
            >
              <Quote className="h-8 w-8 text-gold/20 absolute top-6 right-6" />
              <p className="text-gold-light/60 leading-relaxed mb-6 text-sm italic">
                "{t.text}"
              </p>
              <div>
                <p className="text-gold-light font-semibold text-sm">{t.name}</p>
                <p className="text-gold/50 text-xs mt-1">{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
