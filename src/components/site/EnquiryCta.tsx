import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EnquiryCta({
  eyebrow = "Project enquiry",
  title,
  text,
}: {
  eyebrow?: string;
  title: string;
  text: string;
}) {
  return (
    <section className="container-site mt-32">
      <div className="glass relative overflow-hidden rounded-3xl px-6 py-16 md:px-16 md:py-20">
        <div className="drafting-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="display mt-5 text-3xl text-foreground sm:text-4xl md:text-6xl">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-muted-foreground md:text-lg">
              {text}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Button asChild variant="sand" size="xl">
              <Link to="/contact">
                Discuss a project <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
