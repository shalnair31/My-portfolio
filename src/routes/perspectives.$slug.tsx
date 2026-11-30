import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles, CONTACT, seo, stories } from "@/lib/content";
import { Section } from "@/components/site/ui";

export const Route = createFileRoute("/perspectives/$slug")({
  loader: ({ params }) => {
    const a = articles.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return { article: a, related: stories.find((s) => s.slug === a.related) };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? { ...seo(`${loaderData.article.title} | Shalini Nair`, `An emerging theme by Shalini Nair on ${loaderData.article.topic.toLowerCase()}.`, `/perspectives/${params.slug}`, "article"), meta: [...seo(loaderData.article.title, `An emerging theme on ${loaderData.article.topic.toLowerCase()}.`, `/perspectives/${params.slug}`, "article").meta, { name: "robots", content: "noindex" }] }
      : { meta: [{ title: "Article unavailable" }, { name: "robots", content: "noindex" }] },
  component: ArticlePage,
});

function ArticlePage() {
  const { article: a, related } = Route.useLoaderData();
  const others = articles.filter((x) => x.slug !== a.slug && x.topic === a.topic).slice(0, 2);
  return (
    <article>
      <header className="border-b border-border">
        <div className="container-x fade-up py-20">
          <Link to="/perspectives" className="text-sm text-muted-foreground hover:text-heading">← All perspectives</Link>
          <p className="eyebrow mt-8">{a.topic} · Theme I am exploring</p>
          <h1 className="mt-5 max-w-4xl text-4xl md:text-6xl">{a.title}</h1>
        </div>
      </header>
      <Section>
        <div className="max-w-2xl space-y-6">
          <p className="font-serif text-2xl text-heading">This question connects my practical experience with an evolving leadership and governance perspective.</p>
          <p className="text-muted-foreground">If this question is relevant to your organisation, I would welcome a conversation in the meantime.</p>
          <div className="flex flex-wrap gap-6 text-sm">
            <Link to="/contact" className="link-quiet">Start a conversation</Link>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="link-quiet">Follow on LinkedIn</a>
          </div>
          {related && (
            <div className="mt-12 border-t border-border pt-8">
              <p className="eyebrow">Related case</p>
              <Link to="/impact/$slug" params={{ slug: related.slug }} className="mt-3 block font-serif text-2xl text-heading hover:text-sage">{related.title} →</Link>
            </div>
          )}
          {others.length > 0 && (
            <div className="border-t border-border pt-8">
              <p className="eyebrow">Related perspectives</p>
              <ul className="mt-3 space-y-2">{others.map((o) => <li key={o.slug}><span>{o.title}</span></li>)}</ul>
            </div>
          )}
        </div>
      </Section>
    </article>
  );
}
