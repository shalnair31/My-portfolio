import { createFileRoute } from "@tanstack/react-router";
import { expertise, seo } from "@/lib/content";
import { PageHero, PrimaryLink, Section } from "@/components/site/ui";

export const Route = createFileRoute("/expertise")({
  head: () => seo("Strategic Capabilities | Shalini Nair", "Leadership succession, human capital strategy, culture and values, transformation, women’s leadership and knowledge continuity.", "/expertise"),
  component: Expertise,
});

function Expertise() {
  return (
    <>
      <PageHero eyebrow="Expertise" title="Strategic Capabilities" intro="The common thread across my work is strengthening the people, leadership and cultural systems on which strategy execution depends." />
      <Section>
        <div className="divide-y divide-border border-y border-border">
          {expertise.map((e, i) => (
            <article key={e.id} id={e.id} className="grid scroll-mt-24 gap-6 py-12 md:grid-cols-[4rem_1fr_1fr] md:gap-10">
              <span className="font-serif text-2xl text-gold">0{i + 1}</span>
              <div><h2 className="text-3xl">{e.title}</h2><p className="mt-4 text-muted-foreground">{e.body}</p></div>
              <div className="self-start border-l-2 border-sage bg-card p-6">
                <p className="eyebrow">Question emerging from practice</p>
                <p className="mt-3 font-serif text-xl text-heading">{e.question}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 border-t border-border pt-8"><h2 className="text-3xl">Learning design & professional depth</h2><p className="mt-5 max-w-3xl">Curriculum development, facilitation, participatory training, emotional intelligence, communication, career-transition coaching and HR operations underpin my executive work. My approach combines psychology, organisational development and practical application—not learning as an isolated event.</p></div>
        <p className="mt-10 max-w-2xl text-sm text-muted-foreground">These capabilities reflect executive experience and strategic perspective developed across enterprise and social-sector roles.</p>
        <div className="mt-8"><PrimaryLink to="/impact">See Selected Impact</PrimaryLink></div>
      </Section>
    </>
  );
}
