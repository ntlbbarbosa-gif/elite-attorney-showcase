import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-navy-dark/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[hsl(var(--navy-dark))]" />

      <div className="relative container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="divider-gold mb-8" />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-gold-light mb-6">
            Excelência Jurídica com{" "}
            <span className="text-gradient-gold">Compromisso</span> e{" "}
            <span className="text-gradient-gold">Tradição</span>
          </h1>
          <p className="text-lg sm:text-xl text-gold-light/60 leading-relaxed mb-10 max-w-2xl font-light">
            Há mais de 20 anos oferecendo soluções jurídicas estratégicas para empresas
            e pessoas físicas com a dedicação que seu caso merece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[hsl(var(--gold-dark))] to-[hsl(var(--gold))] text-navy font-semibold text-sm uppercase tracking-widest rounded hover:opacity-90 transition-opacity shadow-gold"
            >
              Agende uma Consulta
            </a>
            <a
              href="#areas"
              className="inline-flex items-center justify-center px-8 py-4 border border-gold/40 text-gold-light text-sm uppercase tracking-widest rounded hover:bg-gold/10 transition-colors"
            >
              Conheça Nossas Áreas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
