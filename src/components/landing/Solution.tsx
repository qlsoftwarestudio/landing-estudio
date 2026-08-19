import { useReveal } from "@/hooks/use-reveal";
import { Workflow, BrainCircuit, LayoutDashboard, Plug } from "lucide-react";

const solutions = [
  {
    icon: Workflow,
    title: "Automatización de procesos",
    desc: "Eliminamos el trabajo manual repetitivo: cargas, validaciones, notificaciones, aprobaciones, conciliaciones.",
    bullets: ["Flujos end-to-end", "Reglas de negocio reales", "Disparadores y notificaciones"],
  },
  {
    icon: BrainCircuit,
    title: "IA aplicada al negocio",
    desc: "Modelos que leen documentos, clasifican emails, generan respuestas y predicen comportamiento de clientes.",
    bullets: ["Lectura de PDFs y emails", "Clasificación y routing", "Asistentes internos"],
  },
  {
    icon: LayoutDashboard,
    title: "SaaS a medida",
    desc: "Un sistema operativo propio para tu empresa: hecho para tu proceso, no adaptaciones forzadas de software genérico.",
    bullets: ["UX para tu equipo", "Métricas en tiempo real", "Multi-rol y multi-empresa"],
  },
  {
    icon: Plug,
    title: "Integración con lo que ya usás",
    desc: "Conectamos tu ERP, contabilidad, mailing, WhatsApp y APIs de organismos. Todo en un solo flujo.",
    bullets: ["APIs REST y webhooks", "ERPs y contabilidad", "WhatsApp Business"],
  },
];

export function Solution() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="solucion" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">La solución</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Sistemas a medida para tu{" "}
            <span className="text-gradient-brand">operación real</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Diseñamos plataformas, automatizaciones e integraciones que reducen costos, escalan capacidad y te devuelven control sobre la operación. Empezamos por concesionarios, pero adaptamos el sistema a cualquier pyme con procesos complejos.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {solutions.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group relative rounded-2xl border border-border/80 bg-card/40 p-7 md:p-8 backdrop-blur-sm hover-lift hover:border-primary/40 transition-all"
              >
                <div className="absolute -inset-px rounded-2xl bg-gradient-brand opacity-0 group-hover:opacity-10 blur-xl transition-opacity pointer-events-none" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                    <Icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{s.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="h-1 w-1 rounded-full bg-primary-glow" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
