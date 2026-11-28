import { philosophy } from "@/data/company";
import { cn } from "@/lib/utils";
import corridor from "@/assets/Assets/project-06-isro/Modern Campus Building Entrance.webp";

export function Philosophy({ index = "05" }: { index?: string }) {
  return (
    <section className="container-site mt-32">
      <div className="relative overflow-hidden rounded-[2rem]">
        <img
          src={corridor}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="deep-fade absolute inset-0" />

        <div className="relative grid gap-10 p-5 pb-16 md:p-10 md:pb-24 lg:grid-cols-12 lg:p-14 lg:pb-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-on-image/80">
                <span>{index}</span>
                <span className="h-px w-8 bg-on-image/50" />
                <span>Architectural philosophy</span>
              </div>
              <h2 className="display mt-6 text-4xl text-on-image sm:text-5xl md:text-7xl">
                Eight principles, <em>one way</em> of working.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-on-image/85">
                Considerations carried through every project, regardless of scale or sector — from the first site visit to the last
                construction detail.
              </p>
              <p aria-hidden className="display text-outline mt-10 hidden text-[11rem] leading-none text-on-image/60 lg:block">
                {String(philosophy.length).padStart(2, "0")}
              </p>
            </div>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {philosophy.map((item, i) => (
              <li
                key={item.title}
                className={cn(
                  "glass-strong group rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 md:p-7",
                  i % 2 === 1 && "sm:translate-y-12 sm:hover:translate-y-11",
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="display text-6xl leading-none text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-2 size-2 rotate-45 border border-primary/60 transition-colors group-hover:bg-primary" aria-hidden />
                </div>
                <h3 className="display mt-8 text-3xl text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
