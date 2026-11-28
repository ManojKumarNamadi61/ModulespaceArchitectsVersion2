import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Milestone } from "lucide-react";
import { company, credentials, yearsInPractice } from "@/data/company";
import { Field, SectionHeading } from "./Field";
import facade from "@/assets/Assets/project-08-gym-stadium/Modern Minimalist Gym Exterior.webp";

const projectTypes = ["Institutional", "Public sector", "Commercial", "Residential", "Interiors", "Master planning", "Urban planning"];

export function Experience({ index = "06" }: { index?: string }) {
  const years = yearsInPractice();
  const now = new Date().getFullYear();
  const ticks = Array.from({ length: Math.floor((now - company.established) / 5) + 1 }, (_, i) => company.established + i * 5);

  return (
    <section className="container-site mt-32">
      <SectionHeading index={index} eyebrow="Experience" title="Two decades of practice, from Hyderabad." />

      <div className="mt-12 grid gap-3 md:grid-cols-12">
        {/* Years */}
        <div className="glass-strong relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 md:col-span-5 md:row-span-2 md:p-10">
          <div className="drafting-grid pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative">
            <p className="eyebrow">Years in practice</p>
            <p className="display mt-4 text-[6.5rem] leading-[0.8] text-primary sm:text-[8rem] md:text-[11rem]">{years}</p>
            <p className="mt-6 max-w-xs leading-relaxed text-muted-foreground">
              Established in {company.established} in Hyderabad, working continuously across institutional, public, corporate and
              residential commissions.
            </p>
          </div>
          <div className="relative mt-12">
            <div className="relative h-px bg-hairline">
              <div className="absolute inset-y-0 left-0 w-full bg-primary/60" />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[0.65rem] text-muted-foreground">
              {ticks.map((t) => (
                <span key={t}>{t}</span>
              ))}
              <span className="text-primary">Today</span>
            </div>
          </div>
        </div>

        {/* Project types over photo */}
        <div className="relative min-h-80 overflow-hidden rounded-[2rem] md:col-span-7">
          <img src={facade} alt="Representative visual: terracotta louvres between concrete floor slabs" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="image-fade absolute inset-0" />
          <div className="glass-deep absolute inset-x-3 bottom-3 rounded-3xl p-5 md:p-6">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-on-image/75">Types of projects</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {projectTypes.map((t) => (
                <li key={t} className="rounded-full border border-on-image/30 bg-on-image/10 px-3 py-1.5 text-sm text-on-image">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glass flex flex-col justify-between rounded-[2rem] p-6 md:col-span-4 md:p-8">
          <MapPin className="size-5 text-primary" />
          <div className="mt-10">
            <p className="eyebrow">Geographical experience</p>
            <p className="display mt-3 text-3xl text-foreground">
              <Field>[Regions and cities of work]</Field>
            </p>
          </div>
        </div>

        <Link to="/about" hash="journey" className="glass group flex flex-col justify-between rounded-[2rem] p-6 transition-colors hover:bg-glass-strong md:col-span-3 md:p-8">
          <div className="flex justify-between">
            <Milestone className="size-5 text-primary" />
            <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <div className="mt-10">
            <p className="eyebrow">Major milestones</p>
            <p className="mt-3 text-foreground">
              <Field>[Verified milestones]</Field>
            </p>
          </div>
        </Link>

        <dl className="glass grid gap-px overflow-hidden rounded-[2rem] bg-hairline sm:grid-cols-2 md:col-span-12 lg:grid-cols-4">
          {credentials.map((c) => (
            <div key={c.label} className="bg-card/60 p-6">
              <dt className="eyebrow">{c.label}</dt>
              <dd className="mt-3 text-sm text-foreground">
                <Field>{c.value}</Field>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
