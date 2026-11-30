import { createFileRoute, Link } from "@tanstack/react-router";
import { history } from "@/lib/history";
import { SectionHead } from "@/components/site/ui";
import { seo, stories } from "@/lib/content";
import { PageHero, Section } from "@/components/site/ui";

export const Route = createFileRoute("/impact/")({
  head: () => seo("Leadership Impact in Practice | Shalini Nair", "Selected cases: challenge, response, outcome and strategic lesson across leadership readiness, capability building and stakeholder alignment.", "/impact"),
  component: Impact,
});

function Impact() {
  return (
    <>
      <PageHero eyebrow="Selected Impact" title="From initiatives to institutional capability." intro="Selected examples of complex problems, decisions, outcomes and lessons from my career." />
      <Section>
        <ol className="space-y-6">
          {stories.map((s, i) => (
            <li key={s.slug}>
              <Link to="/impact/$slug" params={{ slug: s.slug }} className="group grid gap-6 border border-border bg-card p-8 transition hover:border-sage md:grid-cols-[4rem_1fr_auto] md:items-center">
                <span className="font-serif text-3xl text-gold">0{i + 1}</span>
                <div>
                  <p className="eyebrow">{s.relevance}</p>
                  <h2 className="mt-3 text-2xl group-hover:text-sage md:text-3xl">{s.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{s.setting}</p>
                </div>
                <span className="link-quiet text-sm">Read case</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="white"><SectionHead eyebrow="Professional depth" title="Selected programmes and systems" intro="The nine original initiatives remain part of my professional story." /><div className="mt-10 divide-y divide-border border-y border-border">{history.programmes.map((p) => <details key={p.title} className="py-5"><summary className="cursor-pointer font-serif text-2xl text-heading">{p.title}</summary><p className="mt-4 max-w-3xl text-muted-foreground">{p.body}</p></details>)}</div></Section>
    </>
  );
}
