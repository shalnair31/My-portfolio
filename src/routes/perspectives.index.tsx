import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { articles, publishedWriting, seo } from "@/lib/content";
import { PageHero, Section, SectionHead } from "@/components/site/ui";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/perspectives/")({
  head: () => seo("Perspectives & Writing | Shalini Nair", "Original essays on organisational learning, leadership, personal experience and society, alongside emerging questions about resilient organisations.", "/perspectives"),
  component: Perspectives,
});

function Perspectives() {
  const [category, setCategory] = useState("All writing");
  const list = category === "All writing" ? publishedWriting : publishedWriting.filter((a) => a.category === category);
  return <>
    <PageHero eyebrow="Perspectives & writing" title="Questions that shape resilient organisations." intro="My writing explores learning, leadership and the human side of work. My executive and community experience also informs the questions I bring to culture, talent, technology and responsible stewardship." />
    <Section>
      <SectionHead eyebrow="Leadership & governance perspectives" title="Themes I am exploring" />
      <ul className="mt-8 grid gap-x-12 md:grid-cols-2">{articles.slice(0, 5).map((a) => <li key={a.slug} className="border-t border-border py-5 font-serif text-2xl text-heading">{a.title}</li>)}</ul>
    </Section>
    <Section tone="white">
      <SectionHead eyebrow="Published writing" title="Essays, experience and reflection." />
      <div role="group" aria-label="Filter writing" className="mt-8 flex flex-wrap gap-2">{["All writing", "Organisational Learning & Development", "Personal Reflections & Society"].map((c) => <Button key={c} variant={category === c ? "default" : "outline"} onClick={() => setCategory(c)} aria-pressed={category === c} className="h-auto min-h-11 whitespace-normal text-left">{c}</Button>)}</div>
      <div className="mt-10 grid gap-10 md:grid-cols-2">{list.map((a) => <article key={a.title} className="border-t border-border pt-6"><p className="eyebrow">{a.category}</p><h2 className="mt-4 text-3xl">{a.title}</h2><p className="mt-4 text-muted-foreground">{a.description}</p><a href={a.url} target="_blank" rel="noopener noreferrer" className="link-quiet mt-6 inline-block text-sm">Read article (PDF) ↗</a></article>)}</div>
    </Section>
  </>;
}
