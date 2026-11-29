import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="relative border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          title="Projects"
          description="A mix of electronics, embedded systems, controls and 3D design."
        />
        {projects.some((p) => p.isExample) && (
          <div className="mb-10 border border-accent-2/40 bg-bg-raised px-5 py-3 text-sm text-accent-2">
            Cards marked <span className="font-mono-label text-xs">Example</span> are illustrative
            placeholders, not real projects. They&apos;ll be swapped for actual work soon.
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
