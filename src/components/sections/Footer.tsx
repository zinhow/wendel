import { Instagram, Mail, Phone } from "lucide-react";
import logo from "@/assets/start-logo.png";
import { WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/whatsapp";

const Footer = () => {
  const phoneFormatted = "+55 (84) 99702-5011";
  return (
    <footer className="border-t border-border py-12">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Assessoria Start" width={36} height={36} className="h-9 w-9" loading="lazy" />
              <span className="font-display text-lg font-bold">
                ASSESSORIA <span className="text-primary">START</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Marketing digital com foco em vendas. Aceleramos negócios através de estratégia, dados e criatividade.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre</a></li>
              <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#diferenciais" className="hover:text-primary transition-colors">Diferenciais</a></li>
              <li><a href="#resultados" className="hover:text-primary transition-colors">Resultados</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4" /> {phoneFormatted}
                </a>
              </li>
              <li>
                <a href="mailto:assessoriadigitalstart@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="h-4 w-4" /> assessoriadigitalstart@gmail.com
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Instagram className="h-4 w-4" /> @assessoriastart
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Assessoria Start. Todos os direitos reservados.</p>
          <p className="font-mono">WhatsApp: {WHATSAPP_NUMBER}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
