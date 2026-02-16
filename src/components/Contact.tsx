import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="divider-gold mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-semibold text-navy mb-4">
            Entre em Contato
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Estamos prontos para atendê-lo. Agende uma consulta ou envie sua mensagem.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            {[
              { icon: MapPin, label: "Endereço", value: "Av. Paulista, 1578 - Sala 1201\nBela Vista, São Paulo - SP" },
              { icon: Phone, label: "Telefone", value: "(11) 3456-7890" },
              { icon: Mail, label: "E-mail", value: "contato@monteiroassociados.com.br" },
              { icon: Clock, label: "Horário", value: "Segunda a Sexta, 9h às 18h" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-muted-foreground text-sm whitespace-pre-line mt-1">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Nome completo"
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="email"
                placeholder="E-mail"
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <input
              type="text"
              placeholder="Assunto"
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <textarea
              rows={5}
              placeholder="Sua mensagem"
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-[hsl(var(--gold-dark))] to-[hsl(var(--gold))] text-navy font-semibold text-sm uppercase tracking-widest rounded-lg hover:opacity-90 transition-opacity shadow-gold"
            >
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
