import { ArrowRight } from "lucide-react";
import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";

const { recognition } = storyBeats;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Before/after as paired rows rather than two independent columns.
 *
 * The four items are exact 1:1 transformations, but rendering them as two
 * separate lists hid that: the columns had different treatments and different
 * vertical rhythms, so rows never lined up and the reader had to work out
 * which line answered which. One row per shift makes the pairing structural,
 * and the arrow gives the change a direction to read along.
 *
 * Two accessibility rules drive the markup:
 *
 * - The theme is the row's heading and is rendered at every width. It used to
 *   be `lg:hidden`, and so were the "Today" / "With Fincera" labels, which
 *   meant a desktop screen reader met eight sibling headings with nothing
 *   saying which side of the comparison they were on. `display: none` removes
 *   an element from the accessibility tree as well as from the page.
 * - Each side therefore carries an always-rendered `sr-only` prefix; the
 *   visible labels are decoration for sighted readers and are hidden from AT
 *   so nothing is announced twice.
 *
 * This is the one band of the three that keeps a stagger: the rows come in in
 * reading order, which is the same order the transformation is meant to be
 * read in. Its neighbours are deliberately still.
 */
export function StrugglesSection() {
  return (
    <section className="surface-wash section-pad" aria-labelledby="shifts-heading">
      <SiteShell>
        <div className="max-w-3xl">
          <h2 id="shifts-heading" className="display-lg font-display text-balance">
            {recognition.title}
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            {recognition.body}
          </p>
        </div>

        {/* Column headers from 768 up, where the pair sits side by side. */}
        <div
          className="mt-12 hidden grid-cols-[1fr_auto_1fr] items-center gap-6 sm:mt-16 md:grid md:gap-8 lg:gap-12"
          aria-hidden
        >
          <p className="eyebrow text-ink/70">Today</p>
          <span className="w-9 md:w-10" />
          <p className="eyebrow text-primary">With Fincera</p>
        </div>

        <StaggerChildren className="mt-8 md:mt-4">
          {recognition.shifts.map((shift, index) => {
            const themeId = `shift-${slugify(shift.theme)}`;

            return (
              <StaggerItem key={shift.theme}>
                <article
                  aria-labelledby={themeId}
                  className={
                    index === 0
                      ? "py-7 lg:py-8"
                      : "rule border-ink/12 py-7 lg:py-8"
                  }
                >
                  <h3 id={themeId} className="eyebrow mb-5 text-ink/70">
                    {shift.theme}
                  </h3>

                  {/*
                    Both sides align to the top, not to the middle: the two
                    titles are what the reader compares, and centring a row
                    whose halves run to different lengths pulls them apart.
                  */}
                  <div className="grid items-start gap-5 md:grid-cols-[1fr_auto_1fr] md:gap-8 lg:gap-12">
                    {/* Left stays deliberately plain: it is the state you are
                        already in, not something we are selling. */}
                    <div>
                      <p className="eyebrow mb-2 text-ink/70 md:hidden" aria-hidden>
                        Today
                      </p>
                      <p className="font-display text-lg text-ink/70 sm:text-xl">
                        <span className="sr-only">Today: </span>
                        {shift.before.title}
                      </p>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/65 sm:text-base">
                        {shift.before.body}
                      </p>
                    </div>

                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/12 bg-white text-primary md:mt-1 md:h-10 md:w-10"
                      aria-hidden
                    >
                      <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" strokeWidth={2.5} />
                    </span>

                    <div>
                      <p className="eyebrow mb-2 text-primary md:hidden" aria-hidden>
                        With Fincera
                      </p>
                      <p className="font-display text-lg text-ink sm:text-xl">
                        <span className="sr-only">With Fincera: </span>
                        {shift.after.title}
                      </p>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/75 sm:text-base">
                        {shift.after.body}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
