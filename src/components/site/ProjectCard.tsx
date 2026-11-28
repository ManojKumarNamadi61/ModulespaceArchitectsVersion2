import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/company";
import { Field } from "./Field";
import { cn } from "@/lib/utils";
import { ProjectPhoto } from "./ProjectPhoto";

export function ProjectCard({ project, index, className, tall }: { project: Project; index?: number; className?: string; tall?: boolean }) {
  return (
    <Link to="/works/$slug" params={{ slug: project.slug }} className={cn("group block min-w-0", className)}>
      <div className={cn("relative w-full overflow-hidden rounded-2xl border border-glass-border", tall ? "aspect-[4/5]" : "aspect-[4/3]")}>
        <ProjectPhoto
          src={project.image}
          alt={project.imageAlt}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        {index !== undefined && (
          <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[0.65rem] tracking-widest text-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <span className="glass-strong absolute right-4 top-4 grid size-10 place-items-center rounded-full text-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className="mt-5 space-y-3">
        <div className="min-w-0">
          <p className="eyebrow text-primary/90">{project.category}</p>
          <h3 className="mt-2 break-words text-xl font-medium tracking-normal text-foreground">
            <Field>{project.title}</Field>
          </h3>
        </div>
        <p className="break-words text-xs leading-relaxed text-muted-foreground"><Field>{project.location}</Field></p>
      </div>
    </Link>
  );
}
