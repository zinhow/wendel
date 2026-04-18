import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <img
        src={heroBg}
        alt=""
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-8">
            <Sparkles className="h-4 w-4" />
            Marketing digital com foco em vendas
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tighter mb-6">
            Sua marca <br />
            <span className="gradient-text text-glow">na frente.</span> <br />
            Suas vendas <br /> crescendo.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            Somos a Assessoria START: aceleramos negócios com estratégias de tráfego pago,
            gestão de redes sociais e consultoria digital orientada a resultado.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full text-base font-semibold h-14 px-8 glow-yellow"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Quero minha análise gratuita
                <ArrowRight className="ml-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full text-base font-semibold h-14 px-8 border-border hover:bg-secondary"
            >
              <a href="#servicos">Ver serviços</a>
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
          >
            {[
              { v: "+150", l: "Clientes atendidos" },
              { v: "10x", l: "ROI médio" },
              { v: "+5M", l: "Investidos em ads" },
              { v: "Direto", l: "Suporte ágil" },
            ].map((s) => (
              <div key={s.l} className="border-l-2 border-primary pl-4">
                <div className="font-display text-3xl font-bold text-foreground">{s.v}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:flex items-center gap-2 text-primary animate-float">
        <TrendingUp className="h-6 w-6" />
        <span className="font-mono text-sm">growth.start()</span>
      </div>
    </section>
  );
};

export default Hero;
