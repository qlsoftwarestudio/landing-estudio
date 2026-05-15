import { useReveal } from "@/hooks/use-reveal";
import {
  FileSpreadsheet,
  MessageSquareWarning,
  AlertTriangle,
  Users,
  EyeOff,
  TrendingDown,
} from "lucide-react";

const pains = [
  {
    icon: FileSpreadsheet,
    title: "Procesos atrapados en Excel",
    desc: "Planillas que solo entiende una persona, fórmulas frágiles y data duplicada en mil lados.",
  },
  {
    icon: MessageSquareWarning,
    title: "Información dispersa",
    desc: "Pedidos por WhatsApp, aprobaciones por email, decisiones que se pierden en chats.",
  },
  {
    icon: AlertTriangle,
    title: "Errores humanos costosos",
    desc: "Cargas manuales, omisiones y reprocesos que se llevan margen mes a mes.",
  },
  {
    icon: Users,
    title: "Equipo saturado",
    desc: "Tu gente apaga incendios en lugar de hacer el trabajo que mueve el negocio.",
  },
  {
    icon: EyeOff,
    title: "Sin visibilidad real",
    desc: "No sabés qué está pasando ahora. Reportás con datos viejos y decidís a ciegas.",
  },
  {
    icon: TrendingDown,
    title: "El negocio no escala",
    desc: "Cada cliente nuevo significa contratar más gente. La rentabilidad se estanca.",
  },
];

export function Problem() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="problema" className="relative py-24 md:py-32">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">El problema</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Tu empresa crece, pero la operación{" "}
            <span className="text-gradient-brand">no aguanta</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            La mayoría de las pymes y empresas medianas no pierden por falta de demanda. Pierden por procesos que dependen de personas, planillas y buena memoria.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group relative rounded-xl border border-border/80 bg-card/40 p-6 backdrop-blur-sm hover-lift hover:border-primary/40 transition-all"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-brand-soft opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="relative">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-secondary border border-border/80 group-hover:border-primary/40 transition-colors">
                    <Icon className="h-5 w-5 text-primary-glow" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
