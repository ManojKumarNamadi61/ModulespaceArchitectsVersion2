import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectPhoto({ src, alt, number, priority = false, className }: { src?: string; alt: string; number?: number; priority?: boolean; className?: string }) {
  if (src) {
    return <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "low"} className={cn("size-full object-cover", className)} style={{ contentVisibility: "auto" }} />;
  }

  return (
    <div className={cn("flex size-full flex-col items-center justify-center gap-3 bg-secondary/40 px-5 text-center text-muted-foreground", className)}>
      <ImageIcon className="size-8 stroke-1 text-primary/60" aria-hidden />
      <p className="text-sm">{number ? `Project photograph ${String(number).padStart(2, "0")}` : "Project photography"}</p>
      <p className="text-xs">Awaiting studio photographs</p>
    </div>
  );
}