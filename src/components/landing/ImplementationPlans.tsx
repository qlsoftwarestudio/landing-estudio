import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowRight, Check } from "lucide-react";

const plans = [
  {
    title: "Diagnóstico AI Copilot",
    desc: "Para detectar dónde un Copilot puede generar más impacto antes de construir.",
    items: ["Mapeo de procesos", "Identificación de datos disponibles", "Priorización de casos de uso", "Roadmap inicial"],
  },
  {
    title: "Copilot Piloto",
    desc: "Para validar un primer caso de uso con datos reales y adopción del equipo.",
    items: ["1 flujo o área prioritaria", "Integración con fuentes clave", "Asistente funcional", "Medición de impacto inicial"],
  },
  {
    title: "Copilot Operativo",
    desc: "Para escalar el asistente a múltiples áreas, flujos y decisiones del negocio.",
    items: ["Múltiples flujos conectados", "Integraciones CRM/ERP/reportes", "Automatizaciones y agentes", "Optimización continua"],
  },
];

export function ImplementationPlans() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="planes" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Planes de implementación</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Empezá con el nivel de <span className="text-gradient-brand">madurez correcto</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Definimos el alcance según tus datos, operación y velocidad de adopción.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <article key={p.title} className={`relative rounded-2xl border p-8 backdrop-blur-sm hover-lift transition-all ${i === 1 ? "border-primary/50 bg-primary/10" : "border-border/80 bg-card/40"}`}>
              <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <ul className="mt-7 space-y-3">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary-glow shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant={i === 1 ? "brand" : "brand-outline"} size="sm" className="mt-8">
                <a href="#contacto">
                  Solicitar plan recomendado
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
