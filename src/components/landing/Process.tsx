import { useReveal } from "@/hooks/use-reveal";

const steps = [
  { n: "01", title: "Conectamos datos", desc: "Integramos CRM, ventas, operaciones, planillas, APIs o sistemas existentes para que el Copilot trabaje con información real." },
  { n: "02", title: "Configuramos agentes", desc: "Definimos qué puede consultar, responder, priorizar o automatizar según permisos, contexto y reglas del negocio." },
  { n: "03", title: "Entrenamos flujos", desc: "Ajustamos respuestas, acciones, validaciones y escenarios para que el asistente funcione dentro de tu operación diaria." },
  { n: "04", title: "Medimos impacto", desc: "Seguimos ahorro de tiempo, velocidad comercial, errores evitados, adopción del equipo y oportunidades de mejora." },
];

export function Process() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="proceso" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Cómo trabajamos</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Conectamos datos → configuramos agentes → entrenamos flujos →{" "}
            <span className="text-gradient-brand">medimos impacto</span>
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
            <ol className="grid grid-cols-4 gap-6">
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
