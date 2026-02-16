import { Award, BookOpen, Handshake } from "lucide-react";

const stats = [
  { icon: Award, value: "20+", label: "Anos de Experiência" },
  { icon: BookOpen, value: "5.000+", label: "Casos Atendidos" },
  { icon: Handshake, value: "98%", label: "Clientes Satisfeitos" },
];

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-navy">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="divider-gold mb-6" />
            <h2 className="text-3xl sm:text-4xl font-semibold text-gold-light mb-6">
              Sobre o Escritório
            </h2>
            <p className="text-gold-light/60 leading-relaxed mb-6">
              O escritório Monteiro & Associados foi fundado com a missão de oferecer
              serviços jurídicos de excelência, combinando tradição e inovação. Nossa
              equipe multidisciplinar atua de forma estratégica para garantir os melhores
              resultados para nossos clientes.
            </p>
            <p className="text-gold-light/60 leading-relaxed mb-8">
              Com sede em São Paulo e atuação em todo o território nacional, contamos com
              profissionais altamente qualificados e comprometidos com a ética, a
              transparência e a busca incansável pela justiça.
            </p>
            <div className="flex flex-wrap gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <stat.icon className="h-8 w-8 text-gold" />
                  <div>
                    <div className="text-2xl font-bold text-gold-light font-[var(--font-display)]">
                      {stat.value}
                    </div>
                    <div className="text-xs uppercase tracking-wider text-gold-light/50">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-lg bg-navy-light border border-navy-light overflow-hidden flex items-center justify-center">
              <div className="text-center p-12">
                <Handshake className="h-20 w-20 text-gold/30 mx-auto mb-6" />
                <p className="text-gold-light/40 text-sm uppercase tracking-widest">
                  Compromisso com a Justiça
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/20 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
