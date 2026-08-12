import { reviewStandard } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

/**
 * The standard the work is held to — what used to be two sections and a name.
 *
 * This replaces `EdgeSection` (three "pillars" of the engagement) and
 * `FounderSection` (a portrait, a bio, and "every close is reviewed by the
 * person whose name is on the firm"). They made the same argument twice, one
 * band apart, and the second version tied the firm's credibility to one
 * individual. A prospect evaluating an accounting firm wants to know the
 * standard holds whoever is on the file; "a Big-4 CPA reviews every close" is
 * both the stronger claim and the true one.
 *
 * Deliberately still: the band above it is the animated flow diagram and the
 * band below carries the reviews. This one is where the page stops moving and
 * simply states its case.
 */
export function StandardSection() {
  return (
    <section className="surface-wash section-pad" aria-labelledby="standard-heading">
      <SiteShell>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <h2
              id="standard-heading"
              className="display-lg font-display text-balance"
            >
              {reviewStandard.title}
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {reviewStandard.body}
            </p>

            {/*
              The specialisms sit under the claim rather than in a band of
              their own — they qualify it ("this discipline, in these
              sectors") and a separate section for six words each would be a
              scroll's worth of page for a list.
            */}
            <p className="eyebrow mt-10 text-muted-foreground">
              Sectors we know well
            </p>
            <ul role="list" className="mt-4 flex flex-wrap gap-2">
              {reviewStandard.specializations.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <ol role="list" className="lg:col-span-7">
            {reviewStandard.pillars.map((pillar, index) => (
              <li
                key={pillar.title}
                className="rule grid gap-y-2 py-7 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-x-6 sm:py-8"
              >
                {/*
                  Numbered because these are ordered by when they matter to a
                  client — who you deal with, then when you hear from them,
                  then how it fits, then what happens before you see it.
                */}
                <span
                  className="font-mono-stat text-sm text-primary/70"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl text-balance sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 max-w-[58ch] text-base leading-relaxed text-muted-foreground lg:text-lg">
                    {pillar.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </SiteShell>
    </section>
  );
}
