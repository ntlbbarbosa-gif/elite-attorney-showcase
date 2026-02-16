import { Linkedin } from "lucide-react";

const team = [
  {
    name: "Dr. Ricardo Monteiro",
    role: "Sócio Fundador",
    specialty: "Direito Empresarial e Tributário",
    initials: "RM",
  },
  {
    name: "Dra. Fernanda Costa",
    role: "Sócia",
    specialty: "Direito Civil e Imobiliário",
    initials: "FC",
  },
  {
    name: "Dr. André Silveira",
    role: "Sócio",
    specialty: "Direito Trabalhista",
    initials: "AS",
  },
  {
    name: "Dra. Juliana Almeida",
    role: "Associada Sênior",
    specialty: "Direito Público e Administrativo",
    initials: "JA",
  },
];

const Team = () => {
  return (
    <section id="equipe" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="divider-gold mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-semibold text-navy mb-4">
            Nossa Equipe
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Profissionais altamente qualificados e comprometidos com a excelência.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="group text-center bg-card rounded-lg p-8 shadow-card hover:shadow-elegant transition-all duration-300 border border-border hover:border-gold/30"
            >
              <div className="w-24 h-24 rounded-full bg-navy mx-auto mb-5 flex items-center justify-center group-hover:bg-navy-light transition-colors">
                <span className="text-xl font-semibold text-gold font-[var(--font-display)]">
                  {member.initials}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-navy font-[var(--font-display)]">
                {member.name}
              </h3>
              <p className="text-gold-dark text-sm font-medium mt-1">{member.role}</p>
              <p className="text-muted-foreground text-xs mt-2">{member.specialty}</p>
              <button className="mt-4 text-muted-foreground hover:text-gold transition-colors">
                <Linkedin className="h-4 w-4 mx-auto" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
