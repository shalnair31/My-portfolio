import { createFileRoute } from "@tanstack/react-router";
import { Linkedin, Mail } from "lucide-react";
import { CONTACT, seo } from "@/lib/content";
import { PageHero, Section } from "@/components/site/ui";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Shalini Nair | Leadership & Capability Conversations", "Connect with Shalini Nair about leadership continuity, human capital, organisational culture and responsible change.", "/contact"),
  component: Contact,
});
function Contact() {
  return <>
    <PageHero eyebrow="Contact" title="A conversation about leadership, capability and long-term performance." intro="I welcome thoughtful conversations with leaders, professionals and organisations working on leadership continuity, human capital, organisational culture and responsible change." />
    <Section><div className="max-w-3xl border-y border-border py-10"><h2 className="text-3xl">Connect with me</h2><p className="mt-5">{CONTACT.email}</p><div className="mt-8 flex flex-wrap gap-4"><Button asChild size="lg" className="min-h-11"><a href={`mailto:${CONTACT.email}`}><Mail /> Send an Email</a></Button><Button asChild variant="outline" size="lg" className="min-h-11"><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin /> Connect on LinkedIn</a></Button></div></div></Section>
  </>;
}
