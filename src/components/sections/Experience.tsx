import { experience } from "@/content/profile-data";
import { refdes } from "@/content/site";
import { BoardFrame } from "@/components/ui/BoardFrame";
import { BoardSection } from "@/components/ui/BoardSection";
import { SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <BoardSection id="experience">
      <SectionHeading id="experience-title" refdes={refdes.experience} label="Experience" title="Leadership and service" />
      <ol className="space-y-6">
        {experience.map((entry) => (
          <li key={entry.org}>
            <Reveal>
              <div className="board grid gap-6 p-6 sm:p-8 md:grid-cols-[16rem_1fr]">
                <h3 className="text-lg font-semibold tracking-tight text-fg">{entry.org}</h3>
                <ol className="relative space-y-6 border-l-2 border-copper-dim pl-6">
                  {entry.roles.map((role) => (
                    <li key={role.title} className="relative">
                      <span
                        className="absolute top-1.5 -left-[calc(1.5rem+7px)] size-3 rounded-full border-2 border-copper bg-bg"
                        aria-hidden="true"
                      />
                      <p className="text-base font-medium text-fg">{role.title}</p>
                      <p className="mt-1 font-mono text-xs text-subtle">{role.period}</p>
                      {role.details?.length ? (
                        <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-muted">
                          {role.details.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-sm text-subtle italic">Responsibilities to be added.</p>
                      )}
                    </li>
                  ))}
                </ol>
                <BoardFrame />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </BoardSection>
  );
}
