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

          
        </div>

        
      </div>
    </section>
  );
}
