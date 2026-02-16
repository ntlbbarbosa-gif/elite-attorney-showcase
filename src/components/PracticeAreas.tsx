import { Briefcase, Building2, Users, FileText, Shield, Landmark } from "lucide-react";

const areas = [
  { icon: Briefcase, title: "Direito Empresarial", desc: "Assessoria completa para empresas de todos os portes, incluindo contratos, fusões e aquisições." },
  { icon: Building2, title: "Direito Imobiliário", desc: "Atuação em compra, venda, locação e regularização de imóveis com segurança jurídica." },
  { icon: Users, title: "Direito Trabalhista", desc: "Defesa de empresas e trabalhadores em todas as instâncias da Justiça do Trabalho." },
  { icon: FileText, title: "Direito Tributário", desc: "Planejamento tributário estratégico e defesa em processos administrativos e judiciais." },
  { icon: Shield, title: "Direito Civil", desc: "Contratos, responsabilidade civil, família e sucessões com atendimento humanizado." },
  { icon: Landmark, title: "Direito Público", desc: "Licitações, contratos administrativos e defesa perante órgãos governamentais." },
];

const PracticeAreas = () => {
  return (
    <section id="areas" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="divider-gold mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-semibold text-navy mb-4">
            Áreas de Atuação
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Atuamos nas principais áreas do Direito com profissionais especializados e comprometidos com resultados.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area) => (
            <div
              key={area.title}
              className="group bg-card p-8 rounded-lg shadow-card hover:shadow-elegant transition-all duration-300 border border-border hover:border-gold/30"
            >
              <area.icon className="h-10 w-10 text-gold mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-semibold text-navy mb-3 font-[var(--font-display)]">
                {area.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {area.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
