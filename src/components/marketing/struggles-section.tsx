import { ArrowRight } from "lucide-react";
import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { RevealMask, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

const { recognition } = storyBeats;

/**
 * Before/after as paired rows rather than two independent columns.
 *
 * The four items are exact 1:1 transformations, but rendering them as two
 * separate lists hid that: the columns had different treatments and different
 * vertical rhythms, so rows never lined up and the reader had to work out
 * which line answered which. One row per shift makes the pairing structural,
 * and the arrow gives the change a direction to read along.
 */
export function StrugglesSection() {
  return (
    <section className="surface-wash section-pad">
      <SiteShell>
        <div className="max-w-3xl">
          <RevealMask>
            <h2 className="display-lg font-display">{recognition.title}</h2>
          </RevealMask>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            {recognition.body}
          </p>
        </div>

        {/* Column headers, desktop only — on mobile each cell is labelled inline. */}
        <div
          className="mt-14 hidden grid-cols-[1fr_auto_1fr] items-center gap-6 sm:mt-16 lg:grid lg:gap-10"
          aria-hidden
        >
          <p className="eyebrow text-ink/60">Today</p>
          <span className="w-10" />
          <p className="eyebrow text-primary">With Fincera</p>
        </div>

        <StaggerChildren className="mt-6 lg:mt-4">
          {recognition.shifts.map((shift, index) => (
            <StaggerItem key={shift.theme}>
              <article
                className={
                  index === 0
                    ? "py-7 lg:py-8"
                    : "rule border-ink/12 py-7 lg:py-8"
                }
              >
                <p className="eyebrow mb-5 text-ink/45 lg:hidden">
                  {shift.theme}
                </p>

                <div className="grid items-start gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-10">
                  {/* Left stays deliberately plain: it is the state you are
                      already in, not something we are selling. */}
                  <div>
                    <p className="eyebrow mb-2 text-ink/45 lg:hidden">Today</p>
                    <h3 className="font-display text-lg text-ink/60 sm:text-xl">
                      {shift.before.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/55 sm:text-base">
                      {shift.before.body}
                    </p>
                  </div>

                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/12 bg-white text-primary lg:h-10 lg:w-10"
                    aria-hidden
                  >
                    <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" strokeWidth={2.5} />
                  </span>

                  <div>
                    <p className="eyebrow mb-2 text-primary lg:hidden">
                      With Fincera
                    </p>
                    <h3 className="font-display text-lg text-ink sm:text-xl">
                      {shift.after.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/75 sm:text-base">
                      {shift.after.body}
                    </p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
