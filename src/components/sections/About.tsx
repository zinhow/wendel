import { motion } from "framer-motion";
import { Target, Zap, Users } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="relative py-24 md:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm font-mono uppercase tracking-widest text-primary mb-4">
              // Sobre nós
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Não vendemos posts. <br />
              <span className="gradient-text">Construímos crescimento.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A Assessoria Start nasceu para descomplicar o marketing digital de quem
              quer escalar. Unimos estratégia, criatividade e dados para transformar
              cliques em clientes — e clientes em fãs da sua marca.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Trabalhamos lado a lado com micro e pequenas empresas, oferecendo um atendimento
              próximo e processos ágeis, sempre com a métrica certa: <span className="text-primary font-semibold">faturamento</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-4"
          >
            {[
              { icon: Target, title: "Foco em performance", desc: "Cada real investido tem que voltar multiplicado." },
              { icon: Zap, title: "Execução rápida", desc: "Processos ágeis, do briefing à campanha no ar." },
              { icon: Users, title: "Atendimento próximo", desc: "Você fala direto com quem opera sua estratégia." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50"
              >
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
