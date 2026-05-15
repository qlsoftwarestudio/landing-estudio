import { Sparkles, Mail } from "lucide-react";

const links = [
  { href: "#problema", label: "Problema" },
  { href: "#solucion", label: "Solución" },
  { href: "#casos", label: "Casos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-sm">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand shadow-glow">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </span>
              <span className="font-semibold tracking-tight">
                QL <span className="text-muted-foreground font-normal">Software Studio</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Automatización, IA y SaaS a medida para empresas que quieren crecer sin sumar más equipo.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="mailto:hola@qlsoftware.studio"
            className="inline-flex items-center gap-2 text-sm text-foreground hover:text-primary-glow transition-colors"
          >
            <Mail className="h-4 w-4" />
            hola@qlsoftware.studio
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} QL Software Studio. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground">Construido con foco en ROI.</p>
        </div>
      </div>
    </footer>
  );
}
