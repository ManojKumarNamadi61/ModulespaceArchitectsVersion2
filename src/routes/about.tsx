import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus, Minus, UserRound } from "lucide-react";
import { useState } from "react";
import { approachPrinciples, company, leadership, studioCopy } from "@/data/company";
import { Field } from "@/components/site/Field";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import corridor from "@/assets/Assets/project-06-isro/Modern Campus Building Entrance.webp";
import aboutMainImage from "@/assets/Assets/About.About.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: aboutMainImage, fetchPriority: "high" }],
    meta: [
      { title: "About Us — Module Space Architects, Hyderabad" },
      { name: "description", content: "Meet Module Space Architects and discover the studio's vision, approach and people." },
      { property: "og:title", content: "About Module Space Architects" },
      { property: "og:description", content: "The company, vision, approach and people behind a Hyderabad architectural practice founded in 2004." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="container-site pb-8 md:pb-10">
          <div className="grid items-end gap-5 md:grid-cols-2">
            <h1 className="display min-w-0 text-4xl tracking-normal sm:text-5xl md:text-6xl lg:text-7xl">About Us</h1>
            <div className="min-w-0 md:justify-self-end">
              <p className="text-xl text-foreground md:text-2xl">{company.name}</p>
              <p className="mt-2 text-sm text-muted-foreground">Hyderabad · Established {company.established}</p>
            </div>
          </div>
        </div>
        <div className="relative h-[38svh] min-h-55 max-h-120 overflow-hidden sm:h-[42svh] sm:min-h-65">
          <img src={aboutMainImage} alt="Module Space Architects studio and completed architecture" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="container-site py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase text-primary">01 / The studio</p>
              <h2 className="display mt-5 max-w-md text-4xl tracking-normal md:text-5xl">{studioCopy.heroTitle}</h2>
              <Button asChild variant="quiet" className="mt-7 px-0"><Link to="/works">Explore our projects <ArrowUpRight /></Link></Button>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                {studioCopy.aboutCompany.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-t border-hairline pt-6">
                <div><p className="text-xs text-muted-foreground">Established</p><p className="mt-1 text-2xl text-foreground">{company.established}</p></div>
                <div><p className="text-xs text-muted-foreground">Based in</p><p className="mt-1 text-2xl text-foreground">{company.headquarters.split(",")[0]}</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 md:py-24">
        <div className="container-site">
          <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-5">
              <img src={corridor} alt="Representative visual: warm sandstone screen filtering daylight into a concrete corridor" loading="lazy" decoding="async" className="aspect-4/5 max-h-135 w-full object-cover" />
              <figcaption className="mt-3 text-xs text-muted-foreground">Light · Material · Space</figcaption>
            </figure>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-xs uppercase text-primary">02 / Our vision</p>
              <h2 className="display mt-6 max-w-xl text-4xl leading-[1.15] tracking-normal md:text-5xl">{studioCopy.heroIntroduction}</h2>
              <div className="mt-8 h-px w-16 bg-primary/40" />
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">{studioCopy.aboutCompany[1]}</p>
              <div className="mt-10 max-w-lg border-t border-hairline pt-5 text-sm leading-relaxed"><Field>{company.vision}</Field></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-site py-16 md:py-24">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase text-primary">03 / Our approach</p>
            <h2 className="display mt-5 text-4xl tracking-normal md:text-5xl">How we work.</h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">{studioCopy.aboutCompany[2]}</p>
          </div>
          <ol className="border-t border-hairline lg:col-span-7 lg:col-start-6">
            {approachPrinciples.map((principle, index) => {
              const open = expanded === index;
              return (
                <li key={principle.title} className="border-b border-hairline">
                  <Button variant="ghost" onClick={() => setExpanded(open ? null : index)} aria-expanded={open} aria-controls={`approach-${index}`} className="h-auto w-full justify-start gap-4 whitespace-normal rounded-none px-0 py-6 text-left hover:bg-transparent md:gap-6 md:py-7">
                    <span className="shrink-0 font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1 text-lg font-medium text-foreground md:text-2xl">{principle.title}</span>
                    <span className="glass grid size-9 shrink-0 place-items-center rounded-full text-primary">{open ? <Minus aria-hidden /> : <Plus aria-hidden />}</span>
                  </Button>
                  <div id={`approach-${index}`} hidden={!open} className="max-w-xl pb-7 pl-8 text-base leading-relaxed text-muted-foreground md:pl-10">{principle.text}</div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </section>

      <section className="container-site border-t border-hairline pt-16 md:pt-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="text-xs uppercase text-primary">04 / Our people</p><h2 className="display mt-5 text-4xl tracking-normal md:text-5xl">Behind the practice.</h2></div>
            <Button asChild variant="quiet" className="self-start px-0 md:self-auto"><Link to="/contact">Meet us in conversation <ArrowUpRight /></Link></Button>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {leadership.map((person, index) => (
              <article key={person.role} className="glass rounded-lg p-6 md:p-7">
                <div className="flex items-start justify-between">
                  <div className="grid size-20 place-items-center rounded-sm border border-hairline bg-secondary/60 text-muted-foreground"><UserRound className="size-9 stroke-1" aria-hidden /></div>
                  <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Portrait to be provided</p>
                <h3 className="mt-7 text-xl font-medium text-foreground"><Field>{person.name}</Field></h3>
                <p className="mt-2 text-sm text-foreground">{person.role}</p>
                <p className="mt-5 border-t border-hairline pt-4 text-sm text-muted-foreground"><Field>{person.qualifications}</Field></p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
