import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders company text. Any segment wrapped in [square brackets] is an editable
 * placeholder and is shown in a distinct, clearly identified style.
 */
export function Field({
  children,
  className,
  onImage = false,
}: {
  children?: string | undefined;
  className?: string | undefined;
  /** Use over photography, where the bronze placeholder colour would lack contrast. */
  onImage?: boolean;
}) {
  const parts = (children ?? "").split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <span
            key={i}
            title="Placeholder — to be confirmed"
            className={cn(
              "underline decoration-dashed decoration-1 underline-offset-[0.22em]",
              onImage ? "text-on-image decoration-on-image/60" : "text-primary decoration-primary/50",
            )}
          >
            {part.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </span>
  );
}

export function isPlaceholder(value: string) {
  return /^\[[^\]]+\]$/.test(value.trim());
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  className,
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
        {index && <span className="font-mono text-xs text-primary">{index}</span>}
        <span className="h-px w-8 bg-primary/40" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="display mt-5 text-4xl text-foreground md:text-6xl">{title}</h2>
      {lead && <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p>}
    </div>
  );
}
