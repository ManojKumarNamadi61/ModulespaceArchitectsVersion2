import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, expertise, processSteps, projects, studioCopy } from "@/data/company";
import { SectionHeading } from "@/components/site/Field";
import { ProjectCard } from "@/components/site/ProjectCard";
import { TestimonialSlider } from "@/components/site/TestimonialSlider";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";
import aboutImage from "@/assets/Assets/Home.About.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: company.heroImage, imageSrcSet: `${company.heroImageMobile} 960w, ${company.heroImage} 1672w`, imageSizes: "100vw", fetchPriority: "high" }],
    meta: [
      { title: "Module Space Architects — Architecture Practice in Hyderabad since 2004" },
      {
        name: "description",
        content: "Thoughtful architecture, interiors and planning from Module Space Architects, a Hyderabad practice established in 2004.",
      },
      { property: "og:title", content: "Module Space Architects — Hyderabad, since 2004" },
      { property: "og:description", content: "Architecture with purpose. Spaces that endure." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* 01 — Hero */}
      <section className="relative">
        <div className="relative h-svh min-h-130 max-h-300 w-full overflow-hidden sm:min-h-155">
          <img
            src={company.heroImage}
            srcSet={`${company.heroImageMobile} 960w, ${company.heroImage} 1672w`}
            sizes="100vw"
            width={1672}
            height={940}
            alt="Representative visual: concrete and glass pavilion overlooking a rocky landscape at sunset"
            className="absolute inset-0 size-full object-cover object-[74%_50%] md:object-[68%_45%] lg:object-[62%_40%]"
            fetchPriority="high"
          />
          <div className="hero-shade absolute inset-0" />
          <div className="page-gutter relative h-full">
            <div className="mx-auto flex h-full max-w-[110rem] items-center justify-center py-20 text-center sm:py-28">
              <div className="w-full max-w-4xl animate-rise">
                <p className="text-[0.65rem] uppercase tracking-normal text-on-image/85 sm:text-xs">
                  Architects · Hyderabad · Est. {company.established}
                </p>
                <h1 className="display mx-auto mt-5 max-w-3xl text-[2.75rem] leading-[1.02] tracking-normal text-on-image sm:text-6xl lg:text-7xl">
                  {studioCopy.heroTitle}
                </h1>
                <div className="mt-7 flex flex-col items-stretch justify-center gap-3 px-2 sm:flex-row sm:flex-wrap sm:items-center sm:px-0">
                  <Button asChild variant="sand" size="xl">
                    <Link to="/contact">Start a Project <ArrowRight /></Link>
                  </Button>
                  <Button asChild variant="glass" size="xl" className="text-on-image">
                    <Link to="/works">View Projects <ArrowUpRight /></Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — About Us */}
      <section className="container-site mt-28 md:mt-36">
        <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading index="02" eyebrow="Who we are" title="About Us" />
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              {studioCopy.homeAbout.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <Button asChild variant="quiet" className="mt-7 px-0">
              <Link to="/about">Learn More About Us <ArrowUpRight /></Link>
            </Button>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="overflow-hidden rounded-2xl border border-glass-border">
              <img
                src={aboutImage}
                alt="Representative visual: concrete colonnade beside a reflecting pool"
                className="aspect-4/3 w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* 03 — Our Expertise */}
      <section className="container-site mt-28 md:mt-36">
        <Reveal>
          <SectionHeading index="03" eyebrow="What we do" title="Our Expertise" lead="Design and delivery, considered as one clear process." />
          <div className="mt-12 grid border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item, index) => (
              <article
                key={item.title}
                className="group border-b border-hairline px-1 py-7 transition-colors duration-300 hover:bg-glass sm:px-6 lg:min-h-56 lg:py-9"
              >
                <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-xl font-medium tracking-[-0.5px] text-foreground">{item.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 04 — Selected Projects */}
      <section className="container-site mt-28 md:mt-36">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading index="04" eyebrow="Our work" title="Selected Projects" />
            <Button asChild variant="quiet" className="self-start md:self-auto">
              <Link to="/works">View All Projects <ArrowRight /></Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
            {projects.slice(0, 5).map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                tall={index > 1}
                className={cn(index < 2 ? "lg:col-span-3" : "lg:col-span-2")}
              />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 05 — Process */}
      <section className="container-site mt-28 md:mt-36">
        <Reveal>
          <SectionHeading index="05" eyebrow="Process" title="How We Take Projects" lead="Four clear steps, with collaboration at every stage." />
          <ol className="mt-12 grid border-t border-hairline md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-b border-hairline py-8 md:px-6 lg:min-h-64 lg:py-9">
                <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-xl font-medium tracking-[-0.5px] text-foreground">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* 06 — Testimonials */}
      <section className="container-site mt-28 md:mt-36">
        <Reveal>
          <SectionHeading index="06" eyebrow="Testimonials" title="What Clients Say" />
          <div className="mt-12">
            <TestimonialSlider />
          </div>
        </Reveal>
      </section>
      {/* 07 — The shared large CTA footer follows on every page. */}
    </>
  );
}
