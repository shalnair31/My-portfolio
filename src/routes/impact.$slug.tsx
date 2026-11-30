import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { expertise, seo, stories } from "@/lib/content";
import { Section } from "@/components/site/ui";

export const Route = createFileRoute("/impact/$slug")({
  loader: ({ params }) => {
    const i = stories.findIndex((s) => s.slug === params.slug);
    if (i < 0) throw notFound();
    const story = stories[i];
    const next = stories[(i + 1) % stories.length];
    if (!story || !next) throw notFound();
    return { story, next };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? seo(`${loaderData.story.title} | Shalini Nair`, loaderData.story.relevance + " " + loaderData.story.card, `/impact/${params.slug}`, "article")
      : { meta: [{ title: "Case unavailable" }, { name: "robots", content: "noindex" }] },
  component: StoryPage,
});

function StoryPage() {
  const { story: s, next } = Route.useLoaderData();
  const prose = [s.problem, s.action, s.result, s.learning];
  return (
    <article>
      <header className="border-b border-border">
        <div className="container-x fade-up py-20">
          <Link to="/impact" className="text-sm text-muted-foreground hover:text-heading">← All cases</Link>
          <p className="eyebrow mt-8">{s.relevance}</p>
          <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl">{s.title}</h1>
          <p className="mt-6 text-muted-foreground">{s.setting}</p>
        </div>
      </header>
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-8">
            {prose.map((text) => (
              <p key={text} className="text-lg leading-relaxed">{text}</p>
            ))}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="bg-primary p-8 text-primary-foreground">
              <p className="eyebrow">Questions leaders should ask</p>
              <ul className="mt-5 space-y-4">{s.questions.map((q) => <li key={q} className="font-serif text-xl">{q}</li>)}</ul>
            </div>
            <div className="border border-border bg-card p-6">
              <p className="eyebrow">Related expertise</p>
              <ul className="mt-3 space-y-2 text-sm">
                {s.expertise.map((id) => { const e = expertise.find((x) => x.id === id); if (!e) return null; return <li key={id}><Link to="/expertise" hash={id} className="link-quiet">{e.title}</Link></li>; })}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
      <Section tone="white">
        <p className="eyebrow">Next case</p>
        <Link to="/impact/$slug" params={{ slug: next.slug }} className="mt-3 block font-serif text-3xl text-heading hover:text-sage md:text-4xl">{next.title} →</Link>
      </Section>
    </article>
  );
}
