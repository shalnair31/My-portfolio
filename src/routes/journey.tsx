import { createFileRoute } from "@tanstack/react-router";
import { history } from "@/lib/history";
import { Recognition } from "@/components/site/Heritage";
import { seo, timeline } from "@/lib/content";
import { PageHero, Section, SectionHead } from "@/components/site/ui";

export const Route = createFileRoute("/journey")({
  head: () => seo("Professional Journey | Shalini Nair", "Career chronology, education and recognition—from grassroots development to enterprise leadership and organisational capability.", "/journey"),
  component: Journey,
});

const education = [
  ["2023", "Master’s in Psychology", "IGNOU"],
  ["1991", "Master of Social Work, Urban & Rural Community Development", "Tata Institute of Social Sciences"],
  ["1989", "BA (Honours), Psychology", "Indraprastha College, University of Delhi"],
];
const credentials = [
  ["2018", "Counselling Certification", "Chennai Counsellors Foundation"],
  ["2010", "Organisational Development Certificate", "International Institute of Organizational Development"],
];

function List({ items }: { items: string[][] }) {
  return (
    <ul className="mt-8 divide-y divide-border border-y border-border">
      {items.map(([y, t, s]) => (
        <li key={t} className="grid gap-1 py-5 sm:grid-cols-[5rem_1fr]">
          <span className="font-serif text-xl text-gold">{y}</span>
          <div><p className="font-semibold text-heading">{t}</p>{s && <p className="text-sm text-muted-foreground">{s}</p>}</div>
        </li>
      ))}
    </ul>
  );
}

function Journey() {
  return (
    <>
      <PageHero eyebrow="Journey" title="Professional Journey" intro="From grassroots development and participatory change to enterprise leadership and organisational capability." />
      <Section>
        <ol className="relative border-l border-gold/60 pl-8 md:pl-12">
          {timeline.map((t, i) => (
            <li key={t.period} className="relative pb-14 last:pb-0">
              <span aria-hidden className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-gold md:-left-[53px]" />
              <p className="eyebrow">{t.period}</p>
              <h2 className="mt-3 text-3xl">{t.org}</h2>
              <p className="mt-1 font-semibold text-heading">{t.role}</p>
              {t.note && <p className="mt-3 max-w-2xl text-muted-foreground">{t.note}</p>}
              <details className="mt-5 max-w-3xl"><summary className="cursor-pointer text-sm font-semibold text-heading">Full chapter</summary><p className="mt-4 text-muted-foreground">{history.careerDetails[i]}</p></details>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="white">
        <div className="grid gap-16 lg:grid-cols-2">
          <div id="education" className="scroll-mt-24"><SectionHead title="Education" /><List items={education} /></div>
          <div><SectionHead title="Approach & personal development" /><p className="mt-8">My practice also includes storytelling, life skills coaching and Heartfulness meditation training. I am a certified Natural Healer — Reiki Master; these are aspects of my personal development, distinct from my professional credentials.</p><details className="mt-6"><summary className="cursor-pointer font-semibold">Leadership and career coaching development</summary><p className="mt-4 text-muted-foreground">Ascend — Leadership Development and Advanced Achieve — Advanced Leadership, HTC Global Services. Career-transition coaching is also part of my professional practice.</p></details></div>
        </div>
        <div className="mt-16 max-w-3xl"><SectionHead title="Professional credentials" /><List items={[credentials[1], credentials[0]].filter((c) => c !== undefined)} /></div>
      </Section>
      <Section><div id="awards" className="scroll-mt-24"><SectionHead title="Recognition" /><Recognition /></div></Section>
    </>
  );
}
