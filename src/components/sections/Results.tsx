import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Costa",
    role: "Loja de moda feminina",
    text: "Em 3 meses dobramos nosso faturamento online. A equipe Start entende de verdade do que faz.",
    metric: "+210% vendas",
  },
  {
    name: "Rafael Lima",
    role: "Clínica odontológica",
    text: "Saímos do zero para 80 agendamentos/mês via Instagram. Atendimento impecável.",
    metric: "80 leads/mês",
  },
  {
    name: "Juliana Andrade",
    role: "Construtora",
    text: "Profissionais sérios e estratégicos. Mudaram completamente a forma como vejo marketing.",
    metric: "ROI 12x",
  },
];

const Results = () => {
  return (
    <section id="resultados" className="py-24 md:py-32 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <div className="text-sm font-mono uppercase tracking-widest text-primary mb-4">
            // Resultados
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Quem confia, <span className="gradient-text">cresce com a gente</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-card border border-border flex flex-col"
            >
              <Quote className="h-8 w-8 text-primary/30 mb-4" />
              <p className="text-foreground/90 text-lg leading-relaxed mb-8 flex-1">
                "{t.text}"
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  <div className="font-display font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
                <span className="text-sm font-mono font-bold text-primary">{t.metric}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
