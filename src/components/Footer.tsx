import { Scale } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy-dark py-12 border-t border-navy-light">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Scale className="h-5 w-5 text-gold" />
            <span className="text-gold-light font-[var(--font-display)] font-semibold">
              Monteiro & Associados
            </span>
          </div>
          <p className="text-gold-light/40 text-xs text-center">
            © {new Date().getFullYear()} Monteiro & Associados Advocacia. Todos os direitos reservados. OAB/SP 12.345
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
