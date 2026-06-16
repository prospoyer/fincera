import { testimonials } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function TestimonialsSection() {
  return (
    <section className="border-t border-border bg-ink py-24 grain lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionLabel>Client voices</SectionLabel>
          <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
            What our clients say
          </h2>
        </Reveal>

        <StaggerChildren className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <StaggerItem key={item.author}>
              <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card/40 p-8">
                <p className="font-display text-xl leading-relaxed italic text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-8 font-mono-stat text-xs uppercase tracking-[0.14em] text-copper">
                  {item.author}
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
