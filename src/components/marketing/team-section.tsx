import Image from "next/image";
import { officeCat, team, type TeamMember } from "@/lib/site-config";
import { Portrait } from "@/components/graphics/portrait";
import { SiteShell } from "@/components/marketing/site-shell";

/**
 * The bench, and the cat.
 *
 * The page's central claim is "one person, not a queue", and until now it was
 * made entirely in the abstract — four pillars describing a dedicated
 * bookkeeper, with no indication that the firm is small enough for that to be
 * true. Four faces and a name per seat is the cheapest possible proof of it.
 *
 * Round portraits, not the rectangular plates this started with. A circle is
 * the shape a person gets and a rectangle is the shape a product gets, and at
 * the size these run the crop is doing the work either way — a 4:5 plate spent
 * most of its area on shoulders. It also lets the card lead with the face and
 * set the name directly under it, which is the order a reader takes a person
 * in.
 *
 * The four people are drawn; Smokie is photographed. That asymmetry is the
 * honest one: he is the only one of the five who actually exists yet. See the
 * note in `site-config` — the names are placeholders and nothing on the site
 * asserts them beyond these cards.
 *
 * The band deliberately paints no ground of its own. It sits between the pale
 * navy wash above and the gold facts band below, so leaving it transparent
 * lets the page's own paper grid through and gives the sequence a light step
 * between two painted surfaces rather than a third painted one.
 */
export function TeamSection() {
  return (
    <section className="section-pad" aria-labelledby="team-heading">
      <SiteShell>
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="team-heading" className="display-lg font-display text-balance">
            {team.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {team.body}
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:mt-20 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {team.members.map((member, index) => (
            <TeamCard key={member.initials} member={member} index={index} />
          ))}
        </ul>

        {/* ── And one more ─────────────────────────────────────────────── */}
        <div className="standard-plate mt-5 grid items-center gap-8 rounded-[3px] p-8 sm:mt-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-12 lg:p-12">
          {/*
            The same circle the bench wears, at the size a portrait earns when
            it is the real thing. The gold ring is the one place on this plate
            the accent appears as a line rather than as text.
          */}
          <div className="mx-auto w-full max-w-[13rem] sm:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-full ring-1 ring-accent/45 ring-offset-4 ring-offset-[var(--ink)]">
              <Image
                src={officeCat.image}
                alt={`${officeCat.name}, the office cat`}
                fill
                sizes="(min-width: 640px) 15rem, 13rem"
                /*
                  A photograph cannot blink, so the honest motion is the frame
                  breathing: a very slow push, clipped by the circle. Under
                  reduced motion it is simply a portrait.
                */
                className="portrait-drift object-cover"
              />
            </div>
          </div>

          <div className="min-w-0 text-center sm:text-left">
            <p className="eyebrow text-accent">{officeCat.role}</p>
            <h3 className="display-md font-display mt-2 text-balance text-white">
              {officeCat.name}
            </h3>
            <p className="font-mono-stat mt-2 text-sm text-white/55">
              {officeCat.breed} · {officeCat.title}
            </p>
            <p className="mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-white/70 sm:mx-0">
              {officeCat.body}
            </p>

            {/*
              A definition list rather than three more sentences. The joke
              lands harder set as data on a page that sets everything else as
              data — and it is the same mono voice the figures use elsewhere.
            */}
            <dl className="mt-8 grid gap-px overflow-hidden rounded-[3px] bg-white/10 sm:grid-cols-3">
              {officeCat.facts.map((fact) => (
                <div key={fact.label} className="bg-[var(--ink)] px-5 py-4">
                  <dt className="eyebrow text-white/45">{fact.label}</dt>
                  <dd className="font-display mt-1.5 text-base text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}

/**
 * One seat.
 *
 * Portrait, name, role, what the seat does — in that order, because that is
 * the order a person is taken in. A real headshot on `image` replaces the
 * drawing and nothing else about the card moves; the monogram is the last
 * resort, for a seat that has neither.
 */
function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const { initials, name, role, bio, tint, image } = member;

  return (
    <li
      className="tile card-lift flex flex-col items-center p-7 text-center lg:p-8"
      /* The same hairline the fact tiles carry, walking the same bridge tones. */
      style={{ borderTop: `3px solid ${tint}` }}
    >
      <div
        className="relative aspect-square w-28 overflow-hidden rounded-full sm:w-32"
        style={{ background: `color-mix(in oklch, ${tint}, var(--ink) 45%)` }}
      >
        {image ? (
          <Image
            src={image}
            alt={name ?? role}
            fill
            sizes="8rem"
            className="object-cover"
          />
        ) : name ? (
          <Portrait index={index} tint={tint} />
        ) : (
          <span
            className="font-display absolute inset-0 flex items-center justify-center text-3xl tracking-[0.06em] text-white/70"
            aria-hidden
          >
            {initials}
          </span>
        )}
      </div>

      <h3 className="font-display mt-6 text-xl text-balance sm:text-2xl">
        {name ?? role}
      </h3>
      {name ? (
        <p className="eyebrow mt-2 text-muted-foreground">{role}</p>
      ) : null}

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {bio}
      </p>
    </li>
  );
}
