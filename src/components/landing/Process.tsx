import { useReveal } from "@/hooks/use-reveal";

const steps = [
  { n: "01", title: "Diagnóstico", desc: "Mapeamos tu operación actual, encontramos los cuellos de botella y cuantificamos el ahorro potencial." },
  { n: "02", title: "Diseño", desc: "Definimos el flujo nuevo, las integraciones y los KPIs que vamos a mover. Sin ambigüedad." },
  { n: "03", title: "Desarrollo", desc: "Construimos en sprints cortos, con entregas funcionales cada pocas semanas. Vos ves el avance real." },
  { n: "04", title: "Implementación", desc: "Migración de datos, capacitación al equipo y puesta en marcha controlada. Sin frenar el negocio." },
  { n: "05", title: "Escalado", desc: "Optimizamos lo que se usa, sumamos módulos y nuevas automatizaciones según va creciendo el impacto." },
];

export function Process() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="proceso" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Cómo trabajamos</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Un proceso pensado para{" "}
            <span className="text-gradient-brand">mover negocio</span>, no para entregar features
          </h2>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="mt-14 lg:hidden relative">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
          <ol className="space-y-8">
            {steps.map((s) => (
              <li key={s.n} className="relative pl-14">
                <span className="absolute left-0 top-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-sm font-semibold text-primary-foreground shadow-glow">
                  {s.n}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Desktop: horizontal */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            <div className="absolute top-5 left-[5%] right-[5%] h-px bg-gradient-to-r from-primary via-accent to-transparent" />
            <ol className="grid grid-cols-5 gap-6">
              {steps.map((s) => (
                <li key={s.n} className="relative">
                  <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-sm font-semibold text-primary-foreground shadow-glow">
                    {s.n}
                  </span>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
