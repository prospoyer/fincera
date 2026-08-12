import { storyBeats } from "@/lib/site-config";
import { CloseReportCard } from "@/components/marketing/close-report-card";
import { SiteShell } from "@/components/marketing/site-shell";

const { closeCard } = storyBeats.hero;

/**
 * What the client actually receives, given its own band.
 *
 * The card spent the last few revisions wedged into the right half of the
 * hero, where it competed with the headline and got skimmed. Here it has the
 * width to be read: the heading names the promise, the copy dates it, and the
 * card cycles the four documents behind that promise.
 *
 * This is the page's answer to "what am I buying" and it lands before any
 * section that explains how the work is done, because a reader decides whether
 * to care about the process only after they know what comes out of it.
 */
export function DeliverablesSection() {
  return (
    <section className="section-pad" aria-labelledby="deliverables-heading">
      <SiteShell>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="deliverables-heading"
              className="display-lg font-display text-balance"
            >
              {closeCard.label}.
              <span className="block text-muted-foreground">
                {closeCard.period}.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Four documents, on the same date every month, each one checked by
              a CPA before it reaches you. No chasing, no version numbers, no
              wondering whether the balance sheet can be trusted.
            </p>
          </div>

          <div className="lg:col-span-7">
            <CloseReportCard className="mx-auto w-full max-w-xl lg:max-w-none" />
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
