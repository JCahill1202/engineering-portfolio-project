import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const [from] = project.coverGradient;
  return (
    <Link href={`/projects/${project.slug}`} className="card-hover group block h-full border border-border bg-bg-raised">
      <div className="relative h-40 w-full overflow-hidden border-b border-border bg-bg">
        {project.coverImage ? (
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-grid">
            <span className="font-display text-4xl font-semibold opacity-80" style={{ color: from }}>
              {project.title
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </span>
          </div>
        )}
        {project.isExample && (
          <span className="font-mono-label absolute right-2.5 top-2.5 border border-accent-2/50 bg-bg-raised px-2 py-0.5 text-[10px] text-accent-2">
            Example
          </span>
        )}
        {project.inProgress && (
          <span className="font-mono-label absolute right-2.5 top-2.5 border border-accent-2/50 bg-bg-raised px-2 py-0.5 text-[10px] text-accent-2">
            In progress
          </span>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-label text-[11px] text-accent">{project.category}</span>
          <span className="text-xs text-muted">{project.year}</span>
        </div>

        <h3 className="font-display mt-3 flex items-start justify-between gap-2 text-xl font-semibold">
          {project.title}
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent"
          />
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
          {project.tools.slice(0, 4).map((t) => (
            <span key={t} className="font-mono-label text-[11px] text-muted">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
