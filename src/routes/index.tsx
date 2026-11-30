import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { credibility, expertise, publishedWriting, seo, stories } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { PrimaryLink, SecondaryLink, Section, SectionHead } from "@/components/site/ui";
import { Recognition, Testimonials } from "@/components/site/Heritage";
import portrait from "@/assets/portrait.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => seo("Shalini Nair | Human Capital, Leadership & Organisational Capability", "30+ years connecting executive leadership, global learning and development, and participatory community development. Explore Shalini Nair’s work, achievements and writing.", "/"),
  component: Home,
});

function Home() {
  const featured = [stories[0], stories[4], stories[3]].filter((s) => s !== undefined);
  return <>
    <section className="executive-hero">
      <img src={portrait.url} alt="Shalini Nair" width="800" height="1000" fetchPriority="high" />
      <div className="container-x"><div className="hero-copy fade-up">
        <p className="eyebrow">Executive leader · Human Capital & Organisational Capability</p>
        <h1 className="mt-5 text-5xl md:text-6xl">Shalini Nair</h1>
        <h2 className="mt-5 max-w-lg text-3xl md:text-4xl">The human architecture behind sustainable performance.</h2>
        <p className="mt-6 max-w-lg text-base">I connect leadership, talent and culture with the people systems organisations need to navigate change—drawing on three decades across corporate leadership, international operations and grassroots development.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="secondary" className="min-h-11"><Link to="/impact">Explore Leadership Impact <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="ghost" className="min-h-11 border border-primary-foreground/40 hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/perspectives">Read My Perspectives</Link></Button>
        </div>
        <p className="mt-7 text-sm italic opacity-80">Building leaders, shaping cultures, unlocking human potential.</p>
      </div></div>
    </section>
    <section aria-label="Experience at a glance" className="border-b border-border bg-card">
      <dl className="container-x grid grid-cols-2 gap-8 py-9 md:grid-cols-3 lg:grid-cols-5">{credibility.map((c) => <div key={c.label} className="border-l border-gold pl-4"><dt className="sr-only">{c.label}</dt><dd className="font-serif text-4xl text-heading">{c.value}{c.suffix}</dd><dd className="mt-1 text-sm text-muted-foreground">{c.label}</dd>{c.note && <dd className="mt-2 text-xs text-muted-foreground">{c.note}</dd>}</div>)}</dl>
    </section>
    <Section>
      <div className="grid gap-10 lg:grid-cols-2">
        <SectionHead eyebrow="Executive experience, grounded in people" title="Where people strategy meets enterprise execution." />
        <div className="space-y-5"><p>As Director & Head of Global Learning & Development at HTC Global Services, I lead work spanning leadership pipelines, talent assessment, organisational values, coaching, women’s leadership and knowledge continuity.</p><p>I see these not as isolated programmes, but as connected systems that shape an organisation’s ability to execute. Building HR and training capability in Moscow—and earlier working with rural communities—taught me to connect people strategy with operating realities, participation and shared ownership.</p><SecondaryLink to="/about">My experience & approach</SecondaryLink></div>
      </div>
    </Section>
    <Section tone="white">
      <SectionHead eyebrow="Areas of expertise" title="Leadership. Culture. Capability." intro="The disciplines I bring together to develop people and strengthen organisations." />
      <div className="mt-10 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">{expertise.map((e, i) => <Link key={e.id} to="/expertise" hash={e.id} className="group border-t border-border py-7"><span className="text-sm text-muted-foreground">0{i + 1}</span><h3 className="mt-3 text-2xl group-hover:text-sage">{e.title}</h3><p className="mt-3 text-sm text-muted-foreground">{e.short}</p></Link>)}</div>
    </Section>
    <Section>
      <SectionHead eyebrow="Leadership impact" title="From initiatives to institutional capability." intro="Assessment, recurring development journeys and women’s leadership: selected experiences from my work at HTC Global Services." />
      <div className="mt-10 grid gap-8 md:grid-cols-3">{featured.map((s) => <article key={s.slug} className="border-t-2 border-sage pt-6"><p className="eyebrow">{s.setting}</p><h3 className="mt-4 text-3xl">{s.title}</h3><p className="mt-4 text-muted-foreground">{s.card}</p><Link to="/impact/$slug" params={{ slug: s.slug }} className="link-quiet mt-6 inline-block text-sm">Explore the experience →</Link></article>)}</div>
      <div className="mt-10"><SecondaryLink to="/impact">All impact stories & programmes</SecondaryLink></div>
    </Section>
    <Section tone="navy">
      <div className="grid gap-10 lg:grid-cols-2"><div><p className="text-sm opacity-75">Foundations · 1991–2008</p><h2 className="mt-4 text-4xl md:text-5xl">People, participation & stewardship.</h2><p className="mt-6">Before corporate leadership, I worked with communities, public institutions and non-profit organisations where change required listening, shared ownership and practical cooperation.</p></div><div className="space-y-6"><p>At Viksat, I supported forest regeneration through cooperation among villagers, NGOs and the forest department in Sabarkantha and Mehsana, Gujarat—including women’s organisations and locally negotiated protection arrangements.</p><p>Participatory training at Unnati, health advocacy with The Leprosy Mission, media for empowerment at Drishti, labour-policy training and rural development at Drishtee remain part of the bedrock of my work.</p><Link to="/about" hash="foundations" className="inline-block border-b border-gold pb-1 font-semibold">Explore my social-sector foundations →</Link></div></div>
    </Section>
    <Section>
      <SectionHead eyebrow="Perspectives & writing" title="Learning, leadership and the human side of work." />
      <div className="mt-10 grid gap-10 md:grid-cols-2">{publishedWriting.slice(0, 2).map((a) => <article key={a.title} className="border-t border-border pt-6"><p className="eyebrow">{a.category}</p><h3 className="mt-4 text-3xl">{a.title}</h3><p className="mt-4 text-muted-foreground">{a.description}</p><a className="link-quiet mt-6 inline-block text-sm" href={a.url} target="_blank" rel="noopener noreferrer">Read article (PDF) ↗</a></article>)}</div>
      <div className="mt-10"><SecondaryLink to="/perspectives">All writing & personal reflections</SecondaryLink></div>
    </Section>
    <Section tone="white"><SectionHead eyebrow="Recognition" title="Work recognised in learning & development." /><Recognition /><p className="mt-8 text-sm text-muted-foreground">The 2022 award was received by HTC Global Services; the 2023 and 2024 recognitions were individual.</p><Link to="/journey" hash="education" className="link-quiet mt-5 inline-block">Explore my journey & credentials →</Link></Section>
    <Section><SectionHead eyebrow="Voices from my work" title="Relationships built through learning and trust." /><Testimonials /><Link to="/about" hash="testimonials" className="link-quiet mt-10 inline-block">More testimonials →</Link></Section>
    <Section tone="white"><div className="max-w-3xl"><SectionHead eyebrow="An evolving perspective" title="The questions my experience brings into focus." intro="How do we distinguish potential from readiness? Are values reflected in difficult decisions? Whose voice is missing when change is planned? These questions connect my practical experience with a developing governance perspective." /><div className="mt-8"><PrimaryLink to="/contact">Start a conversation</PrimaryLink></div></div></Section>
  </>;
}
