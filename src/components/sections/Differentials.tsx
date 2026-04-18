import { motion } from "framer-motion";
import { Rocket, ShieldCheck, BarChart3, HeartHandshake } from "lucide-react";

const items = [
  { icon: Rocket, title: "Implantação rápida", desc: "Em até 7 dias suas campanhas estão no ar." },
  { icon: BarChart3, title: "Relatórios claros", desc: "Você acompanha métricas que importam, sem enrolação." },
  { icon: ShieldCheck, title: "Sem fidelidade engessada", desc: "Continuamos com você pelo resultado, não pelo contrato." },
  { icon: HeartHandshake, title: "Parceria real", desc: "Time dedicado e disponível, como uma extensão da sua empresa." },
];

const Differentials = () => {
  return (
    <section id="diferenciais" className="py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="text-sm font-mono uppercase tracking-widest text-primary mb-4">
            // Diferenciais
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Por que escolher a <span className="gradient-text">START</span>?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative p-8 rounded-2xl bg-card border border-border hover:-translate-y-1 transition-transform"
            >
              <item.icon className="h-10 w-10 text-primary mb-5" strokeWidth={1.5} />
              <h3 className="font-display text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
