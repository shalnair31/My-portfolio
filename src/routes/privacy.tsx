import { createFileRoute } from "@tanstack/react-router";
import { CONTACT, seo } from "@/lib/content";
import { PageHero, Section } from "@/components/site/ui";
export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy | Shalini Nair", "Privacy information for Shalini Nair’s professional website and direct contact links.", "/privacy"),
  component: Privacy,
});
function Privacy() {
  return <><PageHero eyebrow="Website information" title="Privacy" /><Section><div className="max-w-2xl space-y-6"><h2 className="text-3xl">Contact and external links</h2><p>This website does not ask you to create an account or submit a contact form. Email links open your chosen email application. LinkedIn links take you to LinkedIn, where its own privacy policy applies.</p><p>If you choose to email me, your message and the contact details you include are received through my email service. Please avoid sending confidential employer, client or personal information.</p><p>For questions about information you have shared with me, write to <a className="link-quiet" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p></div></Section></>;
}
