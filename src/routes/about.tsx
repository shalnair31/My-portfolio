import { createFileRoute } from "@tanstack/react-router";
import { history } from "@/lib/history";
import { Foundations, Testimonials } from "@/components/site/Heritage";
import { seo } from "@/lib/content";
import { PageHero, Portrait, Section, SectionHead } from "@/components/site/ui";

export const Route = createFileRoute("/about")({
  head: () => seo("About Shalini Nair | Executive Profile", "Executive leader in human capital, leadership capability and organisational development, with more than three decades across corporate and social sectors.", "/about"),
  component: About,
});

const principles = [
  "Strategy must be matched by capability.",
  "Leadership readiness must be demonstrated, not merely assumed.",
  "Values matter most when decisions are difficult.",
  "Sustainable change requires participation and accountability.",
  "Development should create capacity beyond any one individual.",
];

function About() {
  return (
    <>
      <PageHero eyebrow="Executive Profile" title="About Shalini Nair" intro="Executive leader in human capital, leadership capability and organisational development." />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:self-start"><Portrait /></div>
          <div className="max-w-2xl space-y-6">
            <p className="font-serif text-2xl leading-snug text-heading">For more than three decades, I have worked where people, organisational priorities and change meet.</p>
            <p>My career began in participatory social development and evolved into corporate leadership, where I have focused on the systems that help organisations develop leaders, sustain capability and translate values into practice.</p>
            <p>As Director & Head of Global Learning & Development at HTC Global Services, I lead enterprise-wide work spanning leadership development, talent management, succession readiness, assessment, coaching, knowledge management, organisational values and workforce capability. My emphasis has been on moving beyond training as an event toward leadership and capability as ongoing organisational disciplines.</p>
            <p>Across different stages of my career, I have built functions from the ground up, developed multi-level leadership journeys, introduced more structured assessment into progression decisions, supported women’s leadership development and worked with diverse stakeholders on complex community initiatives. These experiences have reinforced my conviction that organisational performance depends on the quality of the human systems behind strategy.</p>
            <blockquote className="my-10 border-l-2 border-gold py-2 pl-6 font-serif text-3xl italic text-heading md:text-4xl">“I bring the value of human connection and faith in human evolution — physical, mental, emotional and spiritual — to everything I build.”</blockquote>
            <p>I am especially interested in questions of leadership continuity, talent and culture risk, ethical conduct, organisational resilience and readiness for technological change. These are not only operational people issues; they have implications for long-term value creation and responsible oversight.</p>
            <p>My perspective is informed by psychology, organisational development, participatory learning and practical experience across sectors. I value evidence, judgement, humility and the ability to connect strategic intent with the lived realities of people.</p>
          </div>
        </div>
      </Section>
      <Section tone="white" className="scroll-mt-20" >
        <div id="foundations" className="scroll-mt-24"><SectionHead eyebrow="Social-sector foundations" title="Foundations: People, Participation & Stewardship" intro="Before corporate leadership, I learned to work with communities, public institutions and non-profit organisations where change required listening, shared ownership and practical cooperation. These experiences continue to influence how I think about stakeholder interests, inclusion and the human consequences of organisational decisions." /><Foundations /></div>
      </Section>
      <Section><SectionHead eyebrow="Across industries and institutions" title="Consulting Experience" /><ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted-foreground">{history.organisations.map((org) => <li key={org}>{org}</li>)}</ul><p className="mt-6 text-sm text-muted-foreground">Through organisational roles, programme delivery and career-transition work; these references do not imply endorsement or a direct consulting relationship with every organisation.</p></Section>
      <Section tone="white">
        <SectionHead eyebrow="Principles" title="What guides my work" />
        <ol className="mt-10 grid gap-px border border-border bg-border md:grid-cols-5">
          {principles.map((p, i) => (
            <li key={p} className="bg-card p-6"><span className="font-serif text-gold">0{i + 1}</span><p className="mt-3 font-serif text-xl text-heading">{p}</p></li>
          ))}
        </ol>
      </Section>
      <Section>
        <div className="max-w-3xl">
          <p className="eyebrow">Beyond the enterprise</p>
          <p className="mt-5">I am also developing Skill Sculpt, an emerging leadership initiative focused on helping young professional women build confidence, voice, self-leadership and grounded influence. The work reflects my belief that meaningful leadership development strengthens both organisations and the communities around them.</p>
        </div>
      </Section>
      <Section><div id="testimonials" className="scroll-mt-24"><SectionHead eyebrow="Testimonials" title="What people say about working together" /><Testimonials all /></div></Section>
    </>
  );
}
