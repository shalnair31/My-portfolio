import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Home" }, { to: "/about", label: "About" }, { to: "/expertise", label: "Expertise" },
  { to: "/impact", label: "Leadership Impact" }, { to: "/perspectives", label: "Perspectives" }, { to: "/journey", label: "Journey" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-card focus:p-2">Skip to content</a>
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link to="/" className="font-serif text-2xl text-heading" onClick={() => setOpen(false)}>Shalini Nair</Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 text-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} activeOptions={{ exact: n.to === "/" }} className="text-muted-foreground transition-colors hover:text-heading data-[status=active]:text-heading data-[status=active]:font-semibold">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Button asChild className="hidden lg:inline-flex"><Link to="/contact">Connect</Link></Button>
        <Button variant="ghost" size="icon" className="text-heading lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </Button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="container-x flex flex-col py-4">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} activeOptions={{ exact: n.to === "/" }} onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl text-heading data-[status=active]:text-sage">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
