import { useCountUp } from "@/hooks/use-count-up";

interface Metric {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sub: string;
  decimals?: number;
}

const metrics: Metric[] = [
  { value: 80, suffix: "%", label: "Menos tiempo operativo", sub: "Procesos manuales reemplazados por flujos automáticos" },
  { value: 3, suffix: "×", label: "Más capacidad", sub: "Mismo equipo, triple de operaciones procesadas" },
  { value: 1, prefix: "<", suffix: "%", label: "Tasa de errores", sub: "Validaciones y trazabilidad en cada paso" },
  { value: 650, suffix: "%+", label: "ROI estimado", sub: "Payback proyectado en menos de 2 meses según proceso" },
];

function MetricCard({ m }: { m: Metric }) {
  const { ref, display } = useCountUp({ end: m.value, decimals: m.decimals ?? 0 });
  return (
    <div className="relative rounded-2xl border border-border/80 bg-card/40 p-7 backdrop-blur-sm hover:border-primary/40 transition-colors">
      <div className="text-5xl md:text-6xl font-bold tracking-tight text-gradient-brand tabular-nums">
        {m.prefix}
        <span ref={ref}>{display}</span>
        {m.suffix}
      </div>
      <p className="mt-4 text-base font-semibold text-foreground">{m.label}</p>
      <p className="mt-1 text-sm text-muted-foreground">{m.sub}</p>
    </div>
  );
}

export function Metrics() {
  return (
    <section className="relative py-24 md:py-32 border-t border-border/60">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-96 w-[60rem] bg-primary/10 blur-[120px] rounded-full" />
      </div>
      <div className="container relative">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Impacto esperado</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Números que mueven la <span className="text-gradient-brand">P&amp;L</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Basado en proyectos internos y casos implementados. Los resultados varían según operación, volumen y adopción.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <MetricCard key={m.label} m={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
