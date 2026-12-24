import { ArrowUpRight, Mail } from "lucide-react";
import { profile, refdes } from "@/content/site";
import { BoardSection } from "@/components/ui/BoardSection";
import { SectionLabel } from "@/components/ui/primitives";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const [user, domain] = profile.email.split("@");

  return (
    <BoardSection id="contact">
      <Reveal>
        <SectionLabel refdes={refdes.contact}>Contact</SectionLabel>
        <h2 id="contact-title" className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          Let&rsquo;s build something that works in the real world.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          I&rsquo;m open to internships, collaborations and conversations about AI, IoT and embedded systems.
        </p>

        {/* Drawn as a pin header: each link is wired to its own pin. */}
        <div className="connector mt-10 max-w-2xl">
          <a href={`mailto:${profile.email}`} className="pin-link group font-mono text-base text-fg sm:text-xl">
            <Mail className="size-5 shrink-0 text-signal" aria-hidden="true" />
            <span className="min-w-0 break-words">
              {user}@<wbr />
              {domain}
            </span>
            <ArrowUpRight className="size-5 shrink-0 text-subtle group-hover:text-signal" aria-hidden="true" />
          </a>

          <ul aria-label="Profiles">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pin-link text-fg">
                <GitHubIcon />
                GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pin-link text-fg">
                <LinkedInIcon />
                LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </Reveal>
    </BoardSection>
  );
}
