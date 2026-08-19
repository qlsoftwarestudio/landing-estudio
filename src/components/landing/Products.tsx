import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowRight, Car, Check, Users, FileText, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "CRM comercial",
    desc: "Captura de leads desde todos los canales, pipeline visual y seguimiento automático de oportunidades.",
  },
  {
    icon: Car,
    title: "Stock de unidades",
    desc: "Control de vehículos 0km, usados, reservas y entregas en un solo lugar.",
  },
  {
    icon: FileText,
    title: "Cotizaciones y documentación",
    desc: "Cotizaciones en segundos, planes de financiación y documentos vinculados a cada operación.",
  },
  {
    icon: BarChart3,
    title: "Dashboards en tiempo real",
    desc: "Visibilidad de ventas, vendedores, stock y conversión sin depender de planillas.",
  },
];

const bullets = [
  "Implementación estándar en semanas",
  "Personalizable para tu concesionario",
  "Soporte y evolución continua",
];

export function Products() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="productos" className="relative py-24 md:py-32 border-t border-border/60">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl">
          <p className="text-sm font-medium text-primary-glow tracking-wide uppercase">Producto propio</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            Consessio: el sistema que usan los{" "}
            <span className="text-gradient-brand">concesionarios</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Un backoffice completo para concesionarios de autos. Reemplaza planillas, WhatsApp suelto y CRMs genéricos por una plataforma hecha para la operación real.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="group relative rounded-2xl border border-border/80 bg-card/50 p-8 md:p-10 backdrop-blur-sm hover-lift hover:border-primary/40 transition-all overflow-hidden">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-brand opacity-10 blur-3xl group-hover:opacity-20 transition-opacity" />
            <div className="relative">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                <Car className="h-5 w-5 text-primary-foreground" />
              </div>
              <p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">Automotriz · Concesionarios</p>
              <h3 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight">CRM y backoffice para concesionarios</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Desarrollado específicamente para la operación de venta de autos. Conecta leads, stock, cotizaciones, financiación y postventa en una única plataforma.
              </p>

              <ul className="mt-6 space-y-3">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary-glow shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-foreground/90">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild variant="brand" size="sm">
                  <a href="https://landing-consessio.vercel.app/" target="_blank" rel="noopener noreferrer">
                    Ver Concessio
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="brand-outline" size="sm">
                  <a href="https://wa.me/5491160300788?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20Consessio" target="_blank" rel="noopener noreferrer">
                    Consultar por WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="group relative rounded-2xl border border-border/80 bg-card/40 p-6 backdrop-blur-sm hover-lift hover:border-primary/40 transition-all"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                    <Icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h4 className="mt-5 text-lg font-semibold tracking-tight">{f.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
