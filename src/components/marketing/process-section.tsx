import { processSteps } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

export function ProcessSection() {
  return (
    <section
      className="surface-wash-deep section-pad"
      aria-labelledby="process-heading"
    >
      <SiteShell>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <h2
              id="process-heading"
              className="display-lg font-display text-balance"
            >
              How the first month actually goes.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
              Most clients are live within a few business days. If cleanup is
              needed, it is scoped and priced at the start — not discovered
              halfway through.
            </p>
          </div>

          {/*
            The rail is drawn per step rather than as one absolute span across
            the list: only <li> may be a child of <ol>, and the old markup put
            a bare <span> there. Each step except the last carries its own
            segment, so the line ends at the final node instead of overshooting
            it, and it stays continuous because the items are flush.
          */}
          {/* role="list" survives the `list-style: none` that Tailwind's reset
              applies — Safari drops list semantics without it. */}
          <ol role="list" className="lg:col-span-8">
            {processSteps.map((step, index) => {
              const isLast = index === processSteps.length - 1;
              return (
                <li
                  key={step.title}
                  className={cn(
                    "relative flex gap-4 sm:gap-7",
                    index > 0 && "pt-2",
                    isLast ? "pb-0" : "pb-10"
                  )}
                >
                  {isLast ? null : (
                    <span
                      className="absolute inset-y-0 left-[1.25rem] w-px bg-ink/15 sm:left-[1.6875rem]"
                      aria-hidden
                    />
                  )}
                  <span
                    className={cn(
                      // 40px at phone widths so the copy column keeps its
                      // measure; 54px from 640 up where there is room.
                      "font-mono-stat relative z-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xs sm:h-13.5 sm:w-13.5 sm:text-sm",
                      // The last step is the state you stay in, not a stage you
                      // pass through. Gold as a fill marks it; it is never text.
                      isLast
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-ink/15 bg-white text-primary"
                    )}
                    aria-hidden
                  >
                    {step.step}
                  </span>
                  <div className="min-w-0 pt-2">
                    <h3 className="display-md font-display text-balance">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-ink/70 lg:text-lg">
                      {step.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </SiteShell>
    </section>
  );
}
