import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { company, getProject, relatedProjects } from "@/data/company";
import { Field } from "@/components/site/Field";
import { ProjectCard } from "@/components/site/ProjectCard";
import { ProjectPhoto } from "@/components/site/ProjectPhoto";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/works/$slug")({
  loader: ({ params }) => {
    if (["institutional-project-01", "commercial-project-01", "residential-project-01", "master-plan-01", "residential-project-02"].includes(params.slug)) {
      throw redirect({ to: "/works" });
    }
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const title = project ? `${project.title} — ${company.name}` : `Project not found — ${company.name}`;
    const description = project?.overview ?? "Explore the completed architecture portfolio of Module Space Architects.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(!project ? [{ name: "robots", content: "noindex" }] : []),
      ...(project?.image.startsWith("https://") ? [
        { property: "og:image", content: project.image },
        { name: "twitter:image", content: project.image },
      ] : []),
    ] };
  },
  notFoundComponent: () => (
    <section className="container-site pt-40">
      <h1 className="display text-4xl">Project not found</h1>
      <Button asChild variant="quiet" className="mt-8"><Link to="/works"><ArrowLeft /> All projects</Link></Button>
    </section>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const related = relatedProjects(project);
  const paragraphs = project.overview.match(/[^.!?]+[.!?]+(?:\s|$)/g) ?? [project.overview];
  const middle = Math.ceil(paragraphs.length / 2);
  const description = [paragraphs.slice(0, middle).join(" ").trim(), paragraphs.slice(middle).join(" ").trim()].filter(Boolean);

  return (
    <>
      <section className="container-site pt-32 md:pt-36">
        <Button asChild variant="quiet" size="sm" className="px-0"><Link to="/works"><ArrowLeft /> All projects</Link></Button>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="eyebrow text-primary">{project.category}</p>
          <p className="flex items-center gap-2 text-xs text-muted-foreground"><span className="size-1.5 rounded-full bg-primary" />{project.status}</p>
        </div>
        <h1 className="display mt-5 max-w-5xl wrap-break-word text-3xl leading-[1.08] tracking-normal sm:text-4xl md:text-5xl lg:text-6xl">{project.title}</h1>
        <div className="mt-10 grid gap-8 border-t border-hairline pt-8 md:grid-cols-12 md:gap-12">
          <div className="min-w-0 md:col-span-8">
            <h2 className="eyebrow">Project description</h2>
            <div className="mt-5 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <aside className="min-w-0 md:col-span-4">
            <h2 className="eyebrow">Project details</h2>
            <dl className="mt-5 divide-y divide-hairline text-sm">
              {([["Studio", company.name], ["Location", project.location], ["Status", project.status]] as const).map(([label, value]) => (
                <div key={label} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 py-4">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="min-w-0 wrap-break-word leading-relaxed"><Field>{value}</Field></dd>
                </div>
              ))}
            </dl>
            <Button asChild variant="quiet" className="mt-5 h-auto whitespace-normal px-0 text-left"><Link to="/contact">Discuss a similar project <ArrowUpRight /></Link></Button>
          </aside>
        </div>
      </section>

      <section className="container-site mt-16 md:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-7">
          <h2 className="display text-3xl tracking-normal md:text-4xl">Project photographs</h2>
          <p className="text-xs text-muted-foreground">{project.gallery.length ? `${project.gallery.length} photographs` : "Photography to be supplied"}</p>
        </div>
        <div className="mt-8 grid gap-x-5 gap-y-8 md:grid-cols-2">
          {Array.from({ length: project.gallery.length }, (_, index) => {
            const image = project.gallery[index];
            return (
              <figure key={index} className="min-w-0">
                <div className="aspect-4/3 overflow-hidden rounded-lg border border-hairline">
                  <ProjectPhoto src={image?.src ?? ""} alt={image?.alt ?? `${project.title} — photograph ${index + 1}`} number={index + 1} priority={index === 0} />
                </div>
                {image && <figcaption className="mt-3 flex gap-3 text-sm text-muted-foreground"><span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>{image.caption}</figcaption>}
              </figure>
            );
          })}
        </div>
      </section>

      {related.length > 0 && <section className="container-site mt-20 border-t border-hairline pt-8 md:mt-28">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="display text-3xl tracking-normal md:text-4xl">More projects</h2>
          <Button asChild variant="quiet"><Link to="/works">View all projects <ArrowUpRight /></Link></Button>
        </div>
        <div className="mt-8 grid gap-x-5 gap-y-10 md:grid-cols-3">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div>
      </section>}
    </>
  );
}