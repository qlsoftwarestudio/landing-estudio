import { Check, X } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const rows = [
  { label: "Foco principal", ql: "Negocio y ROI medible", trad: "Entregar tickets de desarrollo" },
  { label: "Automatización real", ql: "Procesos completos end-to-end", trad: "Pantallas y formularios sueltos" },
  { label: "Integración con tus sistemas", ql: "APIs, ERPs, WhatsApp, mailing", trad: "Cuesta extra y se posterga" },
  { label: "IA aplicada", ql: "Documentos, emails, predicción", trad: "Buzzword en la propuesta" },
  { label: "Forma de entrega", ql: "Iterativa, valor cada sprint", trad: "Big bang a 6 meses" },
  { label: "Métricas de éxito", ql: "% costo, capacidad, errores", trad: "Funcionalidades entregadas" },
];

export function Differentiators() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Diferenciales</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            QL vs. desarrollo <span className="text-gradient-brand">tradicional</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            La diferencia no está en el stack. Está en cómo se piensa el problema.
          </p>
        </div>

        <div className="mt-14 rounded-2xl border border-border/80 bg-card/40 backdrop-blur-sm overflow-hidden">
          <div className="grid grid-cols-3 border-b border-border/60 bg-secondary/40">
            <div className="p-5 text-sm font-medium text-muted-foreground">Criterio</div>
            <div className="p-5 text-sm font-semibold text-gradient-brand">QL Software Studio</div>
            <div className="p-5 text-sm font-medium text-muted-foreground">Desarrollo tradicional</div>
          </div>
          <div className="divide-y divide-border/60">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-3 items-center hover:bg-secondary/20 transition-colors">
                <div className="p-5 text-sm text-foreground/90">{r.label}</div>
                <div className="p-5 flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary-glow shrink-0">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-foreground">{r.ql}</span>
                </div>
                <div className="p-5 flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-muted text-muted-foreground shrink-0">
                    <X className="h-3 w-3" />
                  </span>
                  <span className="text-muted-foreground">{r.trad}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
