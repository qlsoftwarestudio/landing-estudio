import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
      {/* Background layers */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" />
      <div className="absolute inset-0 radial-glow pointer-events-none animate-pulse-glow" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/40 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-sm animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI Copilots conectados a tus datos reales
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] animate-fade-in">
            Convertí tus datos y procesos en un{" "}
            <span className="text-gradient-brand">AI Copilot</span> para tu negocio
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Implementamos asistentes de IA conectados a tu CRM, ventas, operaciones y reportes para que tu equipo trabaje más rápido, venda mejor y tome decisiones con información real.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in">
            <Button asChild variant="brand" size="xl">
              <a href="#contacto">
                Agendar demo de AI Copilot
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="brand-outline" size="xl">
              <a href="#casos">
                <PlayCircle className="h-4 w-4" />
                Ver casos de uso
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground animate-fade-in">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              ROI estimado <span className="text-foreground font-semibold">650%+</span>
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Payback proyectado <span className="text-foreground font-semibold">&lt; 2 meses</span>
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-glow" />
              Implementación en <span className="text-foreground font-semibold">semanas</span>
            </span>
          </div>
        </div>

        {/* Floating mock surface */}
        <div className="mt-20 mx-auto max-w-5xl reveal-on-mount">
          <div className="relative rounded-2xl border border-border/80 bg-card/60 backdrop-blur-sm shadow-card overflow-hidden">
            <div className="absolute -inset-px rounded-2xl bg-gradient-brand opacity-20 blur-2xl pointer-events-none" />
            <div className="relative grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border/60">
              {/* Bloque 1: Impacto en P&L */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Impacto en la rentabilidad (P&amp;L)
                  </p>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {[
                    { v: "80%", k: "menos tiempo operativo" },
                    { v: "3×", k: "más capacidad" },
                    { v: "<1%", k: "tasa de errores" },
                    { v: "650%+", k: "ROI estimado según proceso" },
                    { v: "<2 meses", k: "payback proyectado" },
                  ].map((s) => (
                    <li key={s.k} className="flex items-baseline gap-3">
                      <span className="min-w-[4.5rem] text-lg md:text-xl font-semibold tracking-tight text-gradient-brand tabular-nums">
                        {s.v}
                      </span>
                      <span className="text-sm text-muted-foreground">{s.k}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bloque 2: Actividad del sistema */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Actividad del sistema (últimos 30 días)
                  </p>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {[
                    { v: "2,481", k: "tickets procesados" },
                    { v: "412 hs", k: "horas ahorradas" },
                    { v: "0.4%", k: "tasa de error" },
                    { v: "$1.2M", k: "en ingresos automatizados" },
                  ].map((s) => (
                    <li key={s.k} className="flex items-baseline gap-3">
                      <span className="min-w-[4.5rem] text-lg md:text-xl font-semibold tracking-tight text-foreground tabular-nums">
                        {s.v}
                      </span>
                      <span className="text-sm text-muted-foreground">{s.k}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
