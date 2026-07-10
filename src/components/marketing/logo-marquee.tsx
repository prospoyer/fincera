import { industries } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

export function LogoMarquee() {
  return (
    <section className="overflow-x-hidden border-y border-border bg-secondary/30 py-10 sm:py-12 lg:py-14">
      <SiteShell>
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground sm:mb-8 sm:text-sm sm:tracking-[0.2em]">
          Trusted across industries
        </p>

        <ul className="marquee-static mb-6 flex flex-wrap gap-3">
          {industries.map((name) => (
            <li
              key={name}
              className="rounded-full border border-border px-4 py-2 text-sm text-foreground/80"
            >
              {name}
            </li>
          ))}
        </ul>

        <div
          className="marquee-animated relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
          aria-hidden="true"
        >
          <div className="animate-marquee flex w-max max-w-none gap-12 sm:gap-16 lg:gap-24">
            {[...industries, ...industries].map((name, index) => (
              <span
                key={`${name}-${index}`}
                className="whitespace-nowrap font-display text-2xl text-foreground/70 lg:text-3xl"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
