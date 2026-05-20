import { useReveal } from "@/hooks/use-reveal";
import { Bot, UserRound } from "lucide-react";

const examples = [
  {
    area: "Ventas",
    user: "¿Qué leads llevan más de 5 días sin seguimiento?",
    assistant: "Encontré 18 leads sin actividad. 6 tienen alta probabilidad de cierre por origen, presupuesto y fecha de contacto. Te sugiero priorizar estos 3.",
  },
  {
    area: "Operaciones",
    user: "¿Qué pedidos están bloqueados hoy?",
    assistant: "Hay 4 pedidos bloqueados: 2 por falta de stock, 1 por aprobación pendiente y 1 por demora logística. Ya preparé el resumen para operaciones.",
  },
  {
    area: "Reportes",
    user: "¿Cómo venimos contra el objetivo comercial del mes?",
    assistant: "Están al 72% del objetivo. Si el ritmo actual se mantiene, cerrarían en 91%. Los vendedores con mayor brecha son Norte y Canal Digital.",
  },
];

export function ConversationExamples() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="conversaciones" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Ejemplos de conversación</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Tu equipo consulta el negocio en <span className="text-gradient-brand">lenguaje natural</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {examples.map((e) => (
            <article key={e.area} className="rounded-2xl border border-border/80 bg-card/50 p-6 backdrop-blur-sm hover:border-primary/40 transition-colors">
              <p className="text-xs uppercase tracking-wider text-primary-glow">{e.area}</p>
              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary border border-border/80 shrink-0">
                    <UserRound className="h-4 w-4 text-muted-foreground" />
                  </span>
                  <p className="rounded-2xl rounded-tl-sm bg-secondary/70 px-4 py-3 text-sm leading-relaxed">{e.user}</p>
                </div>
                <div className="flex gap-3">
                  <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-brand shrink-0">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </span>
                  <p className="rounded-2xl rounded-tl-sm border border-primary/20 bg-primary/10 px-4 py-3 text-sm leading-relaxed text-foreground/90">{e.assistant}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
