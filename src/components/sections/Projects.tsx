import { projects } from "@/content/projects";
import { refdes } from "@/content/site";
import { BoardSection } from "@/components/ui/BoardSection";
import { SectionHeading } from "@/components/ui/primitives";
import { FeaturedProjectCard, ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <BoardSection id="projects">
      <SectionHeading
        id="projects-title"
        refdes={refdes.projects}
        label="Selected work"
        title="Projects"
        intro="Projects across machine learning, IoT, embedded hardware and the web, including one concept design."
      />
      {featured && (
        <Reveal>
          <FeaturedProjectCard project={featured} />
        </Reveal>
      )}
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p) => (
          <li key={p.slug} className={p.wide ? "md:col-span-2" : undefined}>
            <Reveal className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </BoardSection>
  );
}
