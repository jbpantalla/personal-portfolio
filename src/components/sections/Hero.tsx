import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDownRight, FileText, Mail } from "lucide-react";
import { heroPhrases, profile } from "@/content/site";
import { Container, buttonStyles } from "@/components/ui/primitives";
import { HeroCircuit } from "@/components/ui/HeroCircuit";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" data-hero="" className="relative overflow-hidden">
      <HeroCircuit />
      <Container className="relative pt-60 lg:pt-24">
        <div className="lg:max-w-[36rem] xl:max-w-[40rem]">
          {/* nowrap: the wider fallback font would wrap here on phones and shift the page when the web font loads. */}
          <p className="flex items-center gap-2.5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-muted">
            <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
            {profile.title}
          </p>
          {/* Photo sits beside the name; above it on phones, where there is no room. */}
          <div className="mt-6 flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:gap-8 lg:gap-6">
            <h1
              id="hero-title"
              className="text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.03em] text-fg sm:text-6xl xl:text-7xl"
            >
              John Benedict
              <br />
              C. Pantalla
            </h1>
            <Image
              src="/john-benedict-pantalla.png"
              alt={`Portrait of ${profile.name}`}
              width={360}
              height={360}
              sizes="(min-width: 80rem) 9rem, (min-width: 64rem) 7rem, (min-width: 40rem) 10rem, 7rem"
              preload
              className="size-28 shrink-0 rounded-full border border-line-strong sm:size-40 lg:size-28 xl:size-36"
            />
          </div>
          {/* One phrase at a time, in step with the chips; all four when nothing animates. */}
          <ul className="phrases mt-6 text-xl font-medium text-signal sm:text-2xl">
            {heroPhrases.map((phrase, i) => (
              <li key={phrase} style={{ "--i": i } as CSSProperties}>
                {phrase}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonStyles.primary}>
              View projects
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className={buttonStyles.secondary}>
              <Mail className="size-4" aria-hidden="true" />
              Contact
            </a>
            {profile.resume && (
              <a href={profile.resume} target="_blank" rel="noopener" className={buttonStyles.secondary}>
                <FileText className="size-4" aria-hidden="true" />
                Résumé
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            )}
          </div>

          <ul className="mt-8 -ml-4 flex items-center gap-1" aria-label="Profiles">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles.ghost}
              >
                <GitHubIcon />
                <span>GitHub</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles.ghost}
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Laid out like the title block of a board drawing: one strip across the bottom. */}
        <div className="relative mt-14 border border-line-strong bg-surface font-mono text-xs lg:mt-16">
          <span className="bus-start" aria-hidden="true" />
          <div className="flex items-center justify-between border-b border-line-strong px-5 py-2.5 text-subtle">
            <span className="uppercase tracking-[0.16em]">Profile</span>
            <span aria-hidden="true">REV 2026</span>
          </div>
          <dl className="grid gap-px bg-line-strong sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
            <Spec term="Institution" value={profile.school} />
            <Spec term="Program" value={profile.degree} />
            <Spec term="Graduation" value={profile.graduation} />
            <div className="bg-surface px-5 py-4 sm:col-span-3 lg:col-span-1">
              <dt className="uppercase tracking-[0.14em] text-subtle">Focus</dt>
              <dd className="mt-1.5">
                <ul className="grid gap-x-5 gap-y-1 font-sans text-sm text-fg sm:grid-cols-2">
                  {profile.focus.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}

function Spec({ term, value }: { term: string; value: string }) {
  return (
    <div className="bg-surface px-5 py-4">
      <dt className="uppercase tracking-[0.14em] text-subtle">{term}</dt>
      <dd className="mt-1.5 font-sans text-sm text-fg">{value}</dd>
    </div>
  );
}
