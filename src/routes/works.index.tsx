import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { projectCategories, projects } from "@/data/company";
import { SectionHeading } from "@/components/site/Field";
import { ProjectCard } from "@/components/site/ProjectCard";
import { EnquiryCta } from "@/components/site/EnquiryCta";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/works/")({
  head: () => ({
    meta: [
      { title: "Works — Module Space Architects" },
      {
        name: "description",
        content: "Ten completed projects by Module Space Architects across religious, residential, educational, institutional and sports architecture.",
      },
      { property: "og:title", content: "Works — Module Space Architects" },
      { property: "og:description", content: "Explore ten completed religious, residential, educational, institutional and sports projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Works,
});

function Works() {
  const [filter, setFilter] = useState<string>("All Projects");
  const list = filter === "All Projects" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="container-site pt-28 sm:pt-36 md:pt-40">
        <SectionHeading
          eyebrow="Portfolio"
          title="Works"
          lead="Ten completed projects across spiritual, residential, educational, institutional and recreational spaces."
        />
      </section>

      <section className="container-site mt-14">
        <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" role="group" aria-label="Filter projects by category">
          <div className="glass inline-flex min-w-max items-center gap-1.5 rounded-3xl p-1.5">
            {["All Projects", ...projectCategories].map((category) => (
              <Button
                variant="ghost"
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={cn(
                  "h-11 shrink-0 rounded-full px-5 py-2 text-sm transition-all duration-300",
                  filter === category
                    ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground"
                    : "text-muted-foreground hover:bg-glass-strong hover:text-foreground",
                )}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        <p className="mt-4 font-mono text-xs text-muted-foreground">
          {String(list.length).padStart(2, "0")} {list.length === 1 ? "project" : "projects"}
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} tall={i % 3 === 0} />
          ))}
        </div>
      </section>

      <EnquiryCta
        eyebrow="Portfolio enquiry"
        title="Planning something similar?"
        text="If your project shares a category, scale or location with the work shown here, the studio would be glad to discuss your requirements."
      />
    </>
  );
}
