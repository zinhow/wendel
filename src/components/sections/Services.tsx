import { motion } from "framer-motion";
import { Instagram, Megaphone, GraduationCap, LineChart, ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const services = [
  {
    icon: Instagram,
    title: "Gestão de Redes Sociais",
    desc: "Conteúdo estratégico, design de impacto e engajamento real para construir uma marca lembrada.",
    tags: ["Instagram", "TikTok", "Conteúdo"],
  },
  {
    icon: Megaphone,
    title: "Tráfego Pago",
    desc: "Campanhas otimizadas em Meta Ads e Google Ads para gerar leads e vendas previsíveis.",
    tags: ["Meta Ads", "Google Ads", "Performance"],
  },
  {
    icon: LineChart,
    title: "Consultoria Digital",
    desc: "Diagnóstico completo do seu negócio digital com plano de ação claro e mensurável.",
    tags: ["Estratégia", "Funil", "Growth"],
  },
  {
    icon: GraduationCap,
    title: "Treinamentos",
    desc: "Capacitamos você e sua equipe para dominar as ferramentas e estratégias do marketing moderno.",
    tags: ["Workshops", "Mentoria", "In-company"],
  },
];

const Services = () => {
  return (
    <section id="servicos" className="relative py-24 md:py-32 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <div className="text-sm font-mono uppercase tracking-widest text-primary mb-4">
            // Serviços
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Soluções completas para <span className="gradient-text">vender mais</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <motion.a
              key={s.title}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-10 transition-all hover:border-primary hover:shadow-[var(--shadow-elegant)]"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-all" />

              <div className="relative">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <ArrowUpRight className="h-6 w-6 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all" />
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
