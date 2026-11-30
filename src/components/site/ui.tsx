import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/portrait.jpg.asset.json";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-border">
      <div className="container-x fade-up py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
      </div>
    </section>
  );
}

export function Section({ children, tone = "plain", className = "" }: { children: ReactNode; tone?: "plain" | "white" | "navy"; className?: string }) {
  const bg = tone === "white" ? "bg-card" : tone === "navy" ? "bg-primary text-primary-foreground [&_h2]:text-primary-foreground [&_h3]:text-primary-foreground" : "";
  return <section className={`${bg} ${className}`}><div className="container-x py-20 md:py-24">{children}</div></section>;
}

export function SectionHead({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-4 text-3xl md:text-5xl">{title}</h2>
      <span className="rule-gold mt-6" />
      {intro && <p className="mt-6 text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function PrimaryLink({ to, children }: { to: "/about" | "/impact" | "/contact" | "/journey" | "/perspectives" | "/expertise"; children: ReactNode }) {
  return <Button asChild size="lg" className="min-h-11 rounded-sm"><Link to={to}>{children}</Link></Button>;
}
export function SecondaryLink({ to, children }: { to: "/about" | "/impact" | "/contact" | "/journey" | "/perspectives" | "/expertise"; children: ReactNode }) {
  return <Button asChild variant="outline" size="lg" className="min-h-11 rounded-sm border-primary"><Link to={to}>{children}</Link></Button>;
}

export function Portrait() {
  return (
    <figure className="relative">
      <img src={portrait.url} alt="Shalini Nair, Director and Head of Global Learning & Development at HTC Global Services" width="800" height="1000" className="aspect-[4/5] w-full object-cover" />
      <figcaption className="mt-4 border-l-2 border-gold pl-4 text-sm text-muted-foreground">
        Director & Head, Global Learning & Development · HTC Global Services
      </figcaption>
    </figure>
  );
}
