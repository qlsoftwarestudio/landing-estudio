import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowRight, Ship, Car, Check } from "lucide-react";

const cases = [
  {
    icon: Ship,
    tag: "Logística · Despachantes de aduana",
    title: "Plataforma operativa con IA",
    desc: "Un sistema operativo completo para despachantes: gestión de operaciones, lectura automática de documentos y emails con IA, trazabilidad punta a punta.",
    bullets: [
      "80% menos tiempo en tareas operativas",
      "IA que procesa emails y documentos del cliente",
      "Payback en menos de 2 meses",
      "ROI superior a 650% en el primer año",
    ],
  },
  {
    icon: Car,
    tag: "Automotriz · Concesionarios",
    title: "CRM comercial end-to-end",
    desc: "Captura de leads, pipeline visual, cotizaciones automáticas y dashboards en tiempo real para que dirección sepa exactamente cómo va el mes.",
    bullets: [
      "Leads centralizados desde todos los canales",
      "Cotizaciones generadas en segundos",
      "Pipeline y forecast en vivo",
      "Automatización del seguimiento comercial",
    ],
  },
];

export function Cases() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="casos" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Casos en producción</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Sistemas vivos generando{" "}
            <span className="text-gradient-brand">resultados todos los días</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {cases.map((c) => {
            const Icon = c.icon;
            return (
              <article
                key={c.title}
                className="group relative rounded-2xl border border-border/80 bg-card/50 p-8 md:p-10 backdrop-blur-sm hover-lift hover:border-primary/40 transition-all overflow-hidden"
              >
                <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-brand opacity-10 blur-3xl group-hover:opacity-20 transition-opacity" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                    <Icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">{c.tag}</p>
                  <h3 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{c.desc}</p>

                  <ul className="mt-6 space-y-3">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm">
                        <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary-glow shrink-0">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-foreground/90">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button asChild variant="brand-outline" size="sm">
                      <a href="#contacto">
                        Quiero algo así
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
