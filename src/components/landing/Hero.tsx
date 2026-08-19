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
            Desarrollo de sistemas para pymes
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] animate-fade-in">
            La plataforma de backoffice que tu{" "}
            <span className="text-gradient-brand">negocio</span> necesita
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Diseñamos e implementamos sistemas de gestión a medida para pymes con operaciones complejas. Empezamos por concesionarios de autos con Consessio, nuestro producto propio.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in">
            <Button asChild variant="brand" size="xl">
              <a
                href="https://wa.me/5491160300788?text=Hola%2C%20quiero%20saber%20m%C3%A1s%20sobre%20QL%20Software%20Studio"
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribinos por WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="brand-outline" size="xl">
              <a href="#productos">
                <PlayCircle className="h-4 w-4" />
                Conocer nuestro producto
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground animate-fade-in">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Implementación en semanas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Sin compromiso inicial
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Especialistas en pymes
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
