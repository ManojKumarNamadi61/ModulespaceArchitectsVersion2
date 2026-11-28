import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/company";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Field } from "./Field";

export function TestimonialSlider() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const next = (index + testimonials.length) % testimonials.length;
    const card = viewport.children.item(next) as HTMLElement | null;
    if (!card) return;
    viewport.scrollTo({ left: card.offsetLeft, behavior });
    setActive(next);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => goTo(active + 1), 5500);
    return () => window.clearTimeout(timer);
  }, [active, goTo, paused]);

  function updateActive() {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const cards = Array.from(viewport.children) as HTMLElement[];
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const nextDistance = Math.abs(card.offsetLeft - viewport.scrollLeft);
      if (nextDistance < distance) {
        nearest = index;
        distance = nextDistance;
      }
    });
    if (viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 2) nearest = testimonials.length - 1;
    setActive(nearest);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragRef.current = { active: true, startX: event.clientX, startScroll: viewport.scrollLeft };
    viewport.setPointerCapture(event.pointerId);
    setPaused(true);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const viewport = viewportRef.current;
    if (!viewport || !dragRef.current.active) return;
    event.preventDefault();
    viewport.scrollLeft = dragRef.current.startScroll - (event.clientX - dragRef.current.startX);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const viewport = viewportRef.current;
    if (!viewport || !dragRef.current.active) return;
    dragRef.current.active = false;
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    updateActive();
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Illustrative client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="mb-7 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
        <p className="min-w-0 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Illustrative quotes for layout preview. Replace with approved client testimonials.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="outline" size="icon" className="rounded-full" onClick={() => goTo(active - 1)} aria-label="Previous testimonial">
            <ArrowLeft />
          </Button>
          <Button type="button" variant="outline" size="icon" className="rounded-full" onClick={() => goTo(active + 1)} aria-label="Next testimonial">
            <ArrowRight />
          </Button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="relative flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        onScroll={updateActive}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {testimonials.map((testimonial, index) => (
          <article
            key={`${testimonial.role}-${index}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${testimonials.length}`}
            className="glass flex min-h-[330px] min-w-0 shrink-0 basis-[88%] snap-start select-none flex-col rounded-2xl p-6 sm:basis-[64%] md:p-8 lg:basis-[42%]"
          >
            <div className="flex items-center justify-between gap-4">
              <Quote className="size-6 text-primary" aria-hidden />
              <span className="eyebrow text-[0.6rem]">Sample quote</span>
            </div>
            <blockquote className="mt-8 text-xl font-medium leading-snug tracking-[-0.5px] text-foreground md:text-2xl">
              “{testimonial.quote}”
            </blockquote>
            <div className="mt-auto flex items-center gap-4 border-t border-hairline pt-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground"><Field>{testimonial.name}</Field></p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {testimonial.role} · <Field>{testimonial.location}</Field>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2" aria-label="Choose a testimonial">
        {testimonials.map((_, index) => (
          <Button variant="ghost"
            key={index}
            type="button"
            onClick={() => goTo(index)}
            className={cn(
              "h-9 px-0 hover:bg-transparent",
              index === active ? "w-10" : "w-6",
            )}
            aria-label={`Go to testimonial ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
          ><span className={cn("h-1.5 w-full rounded-full", index === active ? "bg-primary" : "bg-primary/20")} /></Button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Testimonial {active + 1} of {testimonials.length}</p>
    </div>
  );
}
