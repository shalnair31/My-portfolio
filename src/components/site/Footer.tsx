import { Link } from "@tanstack/react-router";
import { CONTACT } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl">Shalini Nair</p>
          <p className="mt-3 text-sm opacity-75">Human Capital · Leadership · Culture · Organisational Capability</p>
          <p className="mt-4 font-serif italic">Building leaders, shaping cultures, unlocking human potential.</p>
        </div>
        <ul className="space-y-2 text-sm">
          <li><a className="opacity-80 hover:opacity-100" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="opacity-80 hover:opacity-100" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li><Link to="/privacy" className="opacity-80 hover:opacity-100">Privacy</Link></li>
          <li><Link className="opacity-80 hover:opacity-100" to="/women-leadership">Women’s Leadership & Skill Sculpt</Link></li>
        </ul>
        <p className="text-xs leading-relaxed opacity-65">Perspectives expressed on this website are personal and do not necessarily represent those of current or former employers.</p>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="container-x py-5 text-xs opacity-60">© {new Date().getFullYear()} Shalini Nair. All rights reserved.</p>
      </div>
    </footer>
  );
}
