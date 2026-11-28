import { UserRound, Users } from "lucide-react";
import { leadership } from "@/data/company";
import { cn } from "@/lib/utils";
import { Field } from "./Field";

function PortraitSlot({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-b from-accent via-secondary to-muted", className)} aria-hidden>
      <div className="drafting-grid absolute inset-0" />
      <UserRound className="absolute bottom-0 left-1/2 size-[70%] -translate-x-1/2 translate-y-[12%] text-foreground/10" strokeWidth={0.75} />
      <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">
        Portrait to be provided
      </span>
    </div>
  );
}

/** Home: portrait cards with frosted captions. */
export function LeadershipCards() {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      {leadership.map((p, i) => (
        <article
          key={p.role}
          className={cn("glass relative h-[440px] overflow-hidden rounded-[2rem] md:h-[520px]", i === 0 && "md:col-span-2")}
        >
          <PortraitSlot className="absolute inset-0" />
          <div className="glass-strong absolute inset-x-3 bottom-3 rounded-3xl p-5 md:p-6">
            <div className="flex items-baseline justify-between gap-3">
              <p className="eyebrow text-primary">{p.role}</p>
              <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="display mt-3 text-3xl text-foreground md:text-4xl">
              <Field>{p.name}</Field>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              <Field>{p.qualifications}</Field>
            </p>
            {i === 0 && (
              <p className="mt-4 hidden border-t border-hairline pt-4 text-sm leading-relaxed text-muted-foreground md:block">
                <Field>{p.bio}</Field>
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

/** About: full profiles. */
export function LeadershipProfiles() {
  return (
    <div className="space-y-3">
      {leadership.map((p, i) => (
        <article key={p.role} className="glass grid gap-3 rounded-[2rem] p-3 md:grid-cols-12">
          <PortraitSlot className={cn("aspect-[4/3] rounded-[1.5rem] md:col-span-4 md:aspect-auto md:min-h-80", i % 2 === 1 && "md:order-2")} />
          <div className={cn("flex flex-col p-4 md:col-span-8 md:p-8", i % 2 === 1 && "md:order-1")}>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow text-primary">{p.role}</p>
                <h3 className="display mt-3 text-4xl text-foreground md:text-5xl">
                  <Field>{p.name}</Field>
                </h3>
              </div>
              <span aria-hidden className="display text-outline text-7xl leading-none text-primary/40 md:text-8xl">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <dl className="mt-auto grid gap-px overflow-hidden rounded-2xl bg-hairline pt-0 sm:grid-cols-3 md:mt-10">
              {(
                [
                  ["Qualifications", p.qualifications],
                  ["Memberships", p.memberships],
                  ["Biography", p.bio],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="bg-card/70 p-5">
                  <dt className="eyebrow">{k}</dt>
                  <dd className="mt-2 text-sm text-foreground">
                    <Field>{v}</Field>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      ))}
      <div className="glass-strong flex flex-col gap-4 rounded-[2rem] p-6 sm:flex-row sm:items-center md:p-8">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
          <Users className="size-5" />
        </span>
        <div>
          <p className="eyebrow">Design & technical team</p>
          <p className="mt-1 text-foreground">
            <Field>[Architects, designers and technical staff]</Field>
          </p>
        </div>
      </div>
    </div>
  );
}
