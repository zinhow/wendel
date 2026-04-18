import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-5 py-4 text-whatsapp-foreground shadow-2xl animate-pulse-glow transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2.5} />
      <span className="hidden font-semibold sm:inline">Fale no WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
