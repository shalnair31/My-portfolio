import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/content";
import { PageHero, PrimaryLink, Section } from "@/components/site/ui";

export const Route = createFileRoute("/women-leadership")({
  head: () => seo("Women’s Leadership & Skill Sculpt | Shalini Nair", "Skill Sculpt: an emerging initiative helping young professional women build confidence, voice, self-leadership and grounded influence.", "/women-leadership"),
  component: Women,
});

function Women() {
  return (
    <>
      <PageHero eyebrow="Beyond the enterprise" title="Women’s Leadership & Skill Sculpt" />
      <Section>
        <div className="max-w-2xl space-y-6">
          <p>I am developing Skill Sculpt, an emerging leadership initiative focused on helping young professional women build confidence, voice, self-leadership and grounded influence.</p>
          <p>The work reflects my belief that meaningful leadership development strengthens both organisations and the communities around them—and that inclusion is measured by genuine progression into decision-making roles, not participation alone.</p>
          <div className="pt-4"><PrimaryLink to="/contact">Connect</PrimaryLink></div>
        </div>
      </Section>
    </>
  );
}
