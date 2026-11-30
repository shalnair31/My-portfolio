import { history } from "@/lib/history";
import { recognition } from "@/lib/content";

export function Foundations({ compact = false }: { compact?: boolean }) {
  return <div className="mt-10 divide-y divide-border border-y border-border">
    {history.foundations.map((item) => compact ?
      <div key={item.title} className="py-5"><h3 className="text-2xl">{item.title}</h3><p className="mt-2 text-sm text-muted-foreground">{item.body}</p></div> :
      <details key={item.title} className="py-5"><summary className="cursor-pointer font-serif text-2xl text-heading">{item.title}</summary><p className="mt-4 max-w-3xl">{item.body}</p></details>)}
  </div>;
}

export function Recognition() {
  return <div className="mt-10 grid gap-8 md:grid-cols-3">{recognition.map((award) =>
    <figure key={award.year}>
      <img src={award.image} alt={award.alt} loading="lazy" width="1000" height="740" className="aspect-[4/3] w-full object-contain bg-secondary" />
      <figcaption className="mt-5"><p className="eyebrow">{award.year} · {award.recipient}</p><h3 className="mt-3 text-2xl">{award.title}</h3><p className="mt-2 text-sm text-muted-foreground">{award.body}</p></figcaption>
    </figure>)}</div>;
}

export function Testimonials({ all = false }: { all?: boolean }) {
  const featured = [history.testimonials[0], history.testimonials[1], history.testimonials[2]].filter((t) => t !== undefined);
  const remaining = history.testimonials.slice(3);
  const render = (items: typeof featured) => <div className="mt-10 grid gap-10 lg:grid-cols-3">{items.map((t) =>
    <figure key={t.name} className="border-t border-gold pt-6"><blockquote className="font-serif text-xl leading-relaxed text-heading">{t.quote}</blockquote><figcaption className="mt-6"><p className="text-sm font-semibold">{t.name}</p><p className="mt-1 text-xs text-muted-foreground">{t.role}</p></figcaption></figure>)}</div>;
  return <>{render(featured)}{all && <details className="mt-12 border-t border-border pt-6"><summary className="cursor-pointer font-serif text-2xl text-heading">More voices from my work</summary>{render(remaining)}</details>}</>;
}