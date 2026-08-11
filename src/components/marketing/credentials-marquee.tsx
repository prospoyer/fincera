import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, ShieldCheck } from "lucide-react";
import { certificationBadges } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

const confirmed = certificationBadges.filter((badge) => badge.confirmed);

/* One icon set, one stroke weight — these sit above the logo rail. */
const CREDENTIAL_CLAIMS = [
  { label: "CPA-supervised", icon: ShieldCheck },
  { label: "QuickBooks ProAdvisor", icon: BadgeCheck },
  { label: "Big-4 trained", icon: Award },
] as const;

type CredentialBadge = (typeof confirmed)[number];

type CredentialsMarqueeProps = {
  /** Compact strip under heroes, full band with heading, or inline block inside another section */
  variant?: "strip" | "section" | "embedded";
  className?: string;
};

const TILE =
  "tile flex h-[3.75rem] w-[10.5rem] items-center justify-center px-4 py-3";

function CredentialMark({ badge }: { badge: CredentialBadge }) {
  return (
    <Image
      src={badge.image}
      alt={badge.name}
      width={badge.width}
      height={badge.height}
      className={cn(
        "h-8 w-auto max-w-[8.5rem] object-contain object-center",
        "imageClassName" in badge ? badge.imageClassName : undefined
      )}
    />
  );
}

/**
 * `decorative` is not a styling flag — it decides whether the tile is a link.
 *
 * The animated track is `aria-hidden`, and a hidden subtree that still holds
 * focusable children is a real trap: tabbing lands a keyboard user on a link
 * a screen reader has been told does not exist, and it moves under them at
 * 40s a lap. So the marquee copies render plain marks, and only the static
 * list — the one that is actually exposed — carries the links.
 */
function CredentialLogo({
  badge,
  decorative,
}: {
  badge: CredentialBadge;
  decorative?: boolean;
}) {
  if (decorative) {
    return (
      <span className={TILE}>
        <CredentialMark badge={badge} />
      </span>
    );
  }

  return (
    <Link
      href={badge.href}
      target="_blank"
      rel="noopener noreferrer"
      title={badge.name}
      /* No hover treatment: these scroll past continuously, so a lift just
         flickers as the cursor rests over a moving rail. Focus ring stays
         for keyboard users. */
      className={cn(TILE, "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
    >
      <CredentialMark badge={badge} />
    </Link>
  );
}

function CredentialList({
  copy = 0,
  decorative,
}: {
  copy?: number;
  decorative?: boolean;
}) {
  return (
    <>
      {confirmed.map((badge) => (
        <li key={`${badge.id}-${copy}`} className="shrink-0 list-none">
          <CredentialLogo badge={badge} decorative={decorative} />
        </li>
      ))}
    </>
  );
}

/*
  The track animates by -50%, so one half of it must be wider than the widest
  viewport or the loop shows a gap before it repeats. Four confirmed badges
  are only ~728px, which fell short of a 1297px rail — hence the stutter. Six
  copies puts the half-track past 2100px, seamless to ultrawide.
*/
const MARQUEE_COPIES = 6;

export function CredentialsMarquee({
  variant = "strip",
  className,
}: CredentialsMarqueeProps) {
  const isSection = variant === "section";
  const isEmbedded = variant === "embedded";
  const useMarquee = variant === "strip";

  const logos = (
    <>
      <ul
        className={cn(
          useMarquee ? "credentials-static" : "credentials-grid",
          "mt-0",
          (isSection || isEmbedded) && "is-embedded mt-8"
        )}
      >
        <CredentialList />
      </ul>

      {useMarquee ? (
        <div
          className="credentials-animated marquee-mask mt-0 overflow-hidden"
          aria-hidden="true"
        >
          <ul className="animate-marquee flex w-max items-center gap-4">
            {Array.from({ length: MARQUEE_COPIES }).map((_, copy) => (
              <CredentialList key={copy} copy={copy} decorative />
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );

  const label =
    isSection || isEmbedded ? (
      <p className="eyebrow text-muted-foreground">Credentials we stand behind</p>
    ) : (
      <ul className="mb-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 sm:gap-x-10">
        {CREDENTIAL_CLAIMS.map(({ label: text, icon: Icon }) => (
          <li
            key={text}
            className="flex items-center gap-2 text-muted-foreground"
          >
            <Icon
              className="h-4 w-4 shrink-0 text-primary"
              strokeWidth={1.75}
              aria-hidden
            />
            <span className="eyebrow">{text}</span>
          </li>
        ))}
      </ul>
    );

  if (isEmbedded) {
    return (
      <div
        className={cn("mt-12 border-t border-border pt-10", className)}
        aria-label="Credentials and partnerships"
      >
        {label}
        {logos}
      </div>
    );
  }

  return (
    <section
      className={cn(
        isSection
          ? "surface-wash border-y border-border section-pad"
          : "border-b border-border/70 bg-background py-10 lg:py-12",
        className
      )}
      aria-label="Credentials and partnerships"
    >
      <SiteShell>
        {label}
        {logos}
      </SiteShell>
    </section>
  );
}
