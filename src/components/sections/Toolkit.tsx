import { Code2, Cpu, Layers, Wrench } from "lucide-react";
import { skillGroups } from "@/content/profile-data";
import { refdes } from "@/content/site";
import { BoardSection } from "@/components/ui/BoardSection";
import { SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const groupIcons = [Code2, Layers, Wrench, Cpu];

export function Toolkit() {
  return (
    <BoardSection id="toolkit">
      <SectionHeading id="toolkit-title" refdes={refdes.toolkit} label="Technical toolkit" title="Tools I build with" />
      <Reveal>
        <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, i) => {
            const Icon = groupIcons[i];
            return (
              <div key={g.label} className="pack p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">{g.label}</h3>
                  <Icon className="size-4 text-signal" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <ul className="mt-6 space-y-2.5">
                  {g.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[0.95rem] text-fg before:size-1.5 before:shrink-0 before:bg-copper">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>
    </BoardSection>
  );
}
