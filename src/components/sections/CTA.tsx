import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const CTA = () => {
  return (
    <section id="contato" className="py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] p-10 md:p-20 text-center"
          style={{ background: "var(--gradient-primary)" }}
        >
          <div className="absolute inset-0 grid-pattern opacity-10" />

          <div className="relative">
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[0.95] tracking-tighter mb-6 max-w-3xl mx-auto">
              Pronto para acelerar suas vendas?
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mx-auto mb-10">
              Agende uma análise gratuita e descubra como podemos colocar sua marca no próximo nível.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-full text-base font-bold h-14 px-10 bg-background text-foreground hover:bg-background/90"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp agora
                <ArrowRight />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
