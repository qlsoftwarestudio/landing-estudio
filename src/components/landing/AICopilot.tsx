import { useReveal } from "@/hooks/use-reveal";
import { BarChart3, Headphones, Settings2, TrendingUp } from "lucide-react";

const capabilities = [
  {
    icon: TrendingUp,
    title: "Ventas",
    desc: "Preguntá qué leads están sin seguimiento, qué clientes conviene recuperar y qué vendedor necesita foco.",
  },
  {
    icon: Settings2,
    title: "Operaciones",
    desc: "Detectá tareas atrasadas, pedidos bloqueados, envíos demorados o procesos que requieren intervención.",
  },
  {
    icon: BarChart3,
    title: "Reportes",
    desc: "Consultá métricas en lenguaje natural sin esperar un dashboard nuevo o una planilla.",
  },
  {
    icon: Headphones,
    title: "Atención al cliente",
    desc: "Respondé consultas frecuentes, generá mensajes y automatizá seguimiento con contexto real del negocio.",
  },
];

export function AICopilot() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="ai-copilot" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Capacidades</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Tecnología que responde a tu{" "}
            <span className="text-gradient-brand">operación</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Desde automatizaciones hasta asistentes conectados a tus datos, construimos herramientas que tu equipo usa todos los días para vender, operar y decidir mejor.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="group relative rounded-2xl border border-border/80 bg-card/40 p-6 backdrop-blur-sm hover-lift hover:border-primary/40 transition-all">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                  <Icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
