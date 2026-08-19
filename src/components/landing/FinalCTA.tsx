import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarCheck } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="contacto" className="relative py-24 md:py-32">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/60 p-10 md:p-16 text-center">
          {/* Animated gradient backdrop */}
          <div
            className="absolute inset-0 opacity-40 animate-gradient-shift pointer-events-none"
            style={{
              background:
                "linear-gradient(120deg, hsl(258 90% 60% / 0.4), hsl(217 91% 55% / 0.3), hsl(258 90% 60% / 0.4))",
              backgroundSize: "200% 200%",
            }}
          />
          <div className="absolute inset-0 grid-pattern opacity-50 pointer-events-none" />
          <div className="absolute left-1/2 -top-20 -translate-x-1/2 h-64 w-[40rem] bg-primary/30 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/40 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-sm">
              <CalendarCheck className="h-3.5 w-3.5 text-primary-glow" />
              Respuesta en el día · Sin compromiso · Enfoque en tu operación
            </div>

            <h2 className="mt-6 text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              Hablemos del sistema que tu{" "}
              <span className="text-gradient-brand">negocio</span> necesita
            </h2>

            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              En una breve conversación entendemos tu operación, detectamos los procesos que más te cuestan y te proponemos un primer paso concreto para empezar.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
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
                <a href="#solucion">Conocer más servicios</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
