import { Building2, GraduationCap, Handshake, Home, Landmark, Hotel, type LucideIcon } from "lucide-react";
import { sectors } from "@/data/company";
import { Field, SectionHeading } from "./Field";

const icons: LucideIcon[] = [Landmark, GraduationCap, Building2, Hotel, Home, Handshake];

export function Clients({ index = "07" }: { index?: string }) {
  return (
    <section className="mt-32">
      <div className="page-gutter">
        <div className="glass overflow-hidden rounded-full">
          <div className="flex animate-marquee gap-10 whitespace-nowrap py-5 [width:max-content]">
            {[...sectors, ...sectors].map((s, i) => (
              <span key={i} className="flex items-center gap-10">
                <span className="display text-3xl italic text-foreground md:text-4xl">{s.name}</span>
                <span className="size-2 rotate-45 bg-primary" aria-hidden />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container-site mt-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index={index}
              eyebrow="Clients & relationships"
              title="Six client groups, one standard."
              lead="The studio works with public bodies, institutions, companies, developers and private households, together with a network of consultants."
            />
            <div className="glass-strong mt-8 rounded-3xl p-6">
              <p className="eyebrow">Client references</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Names and logos are published only with the client's permission.
              </p>
              <p className="mt-3 text-sm text-foreground">
                <Field>[Approved client list]</Field>
              </p>
            </div>
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {sectors.map((s, i) => {
            const Icon = icons[i % icons.length] ?? Building2;
            return (
              <li
                key={s.name}
                className="glass group relative flex min-h-64 flex-col overflow-hidden rounded-[2rem] p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-glass-strong hover:shadow-lift md:p-8"
              >
                <span
                  aria-hidden
                  className="display text-outline pointer-events-none absolute -right-2 -top-6 text-[9rem] leading-none text-primary/25 transition-colors group-hover:text-primary/45"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative grid size-12 place-items-center rounded-2xl bg-primary/12 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="display relative mt-auto pt-10 text-3xl text-foreground">{s.name}</h3>
                <p className="relative mt-3 border-t border-hairline pt-3 text-sm text-muted-foreground">
                  <Field>{s.note}</Field>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
