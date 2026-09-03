import { cn } from "@/lib/utils";

/**
 * Drawn vignettes for the articles, one per piece.
 *
 * The index and the related-article cards were pure type, which made seven
 * pieces read as seven paragraphs of the same length. These give each one a
 * mark the eye can find it by on a second visit — the thing you remember about
 * a piece you half-read a month ago is rarely its title.
 *
 * Drawn rather than photographed, for the reason the step vignettes already
 * give: a stock photograph of a stranger at a laptop says nothing about a
 * close calendar, and an accounting firm is the last business that should
 * decorate itself with people it has never met. Each is the artefact the piece
 * is actually about — a filed sheet, a fork in a road, a stack that has got
 * away from someone, a parent account and its children.
 *
 * One grammar with `step-vignette`: 1.6 stroke on a 96-unit square, the same
 * corner radius, and gold reserved through `.v-accent` for the single element
 * the piece turns on. The base stroke is `currentColor`, so a card sets the
 * drawing's weight by setting its own text colour.
 *
 * Keyed by slug rather than by index: an article's drawing should not change
 * because another article was published before it.
 */
const SCENES: Record<string, React.ReactNode> = {
  /* The close: a filed sheet, and the tick that says the month is finished. */
  "month-end-close-checklist": (
    <>
      <rect x="16" y="12" width="52" height="66" rx="4" />
      <path d="M28 30h28M28 42h28M28 54h16" />
      <circle cx="68" cy="66" r="15" className="v-accent" />
      <path d="M61 66l5 5 9-10" className="v-accent" />
    </>
  ),

  /*
    The decision: one road, two ways, and the one you are being asked about.

    Drawn larger than it first was. At the original scale the stem was barely
    a third of the square and the two heads were small enough that the mark
    read as lighter than the six beside it — in a grid the odd one out looks
    like a mistake rather than a variation. The stem now runs most of the
    height and the branches reach the full width, so it carries the same weight
    as its neighbours.
  */
  "when-to-stop-doing-your-own-books": (
    <>
      <path d="M48 88V52" />
      <path d="M48 52 23 31" />
      <circle cx="16" cy="24" r="10" />
      <path d="M48 52 73 31" className="v-accent" />
      <circle cx="80" cy="24" r="10" className="v-accent" />
    </>
  ),

  /* Jurisdictions above the return they all end up on. */
  "ecommerce-sales-tax-and-1099-basics": (
    <>
      <rect x="8" y="12" width="22" height="22" rx="3" />
      <rect x="37" y="12" width="22" height="22" rx="3" className="v-accent" />
      <rect x="66" y="12" width="22" height="22" rx="3" />
      <path d="M19 34v8M48 34v8M77 34v8" />
      <rect x="24" y="48" width="48" height="38" rx="4" />
      <path d="M34 60h28M34 70h28M34 78h16" />
    </>
  ),

  /* The backlog: months stacked out of line, and the one being brought current. */
  "catch-up-bookkeeping-what-it-costs": (
    <>
      <rect x="10" y="12" width="46" height="24" rx="4" />
      <rect x="22" y="34" width="46" height="24" rx="4" />
      <rect x="34" y="56" width="46" height="24" rx="4" className="v-accent" />
      <path d="M46 68l5 5 10-11" className="v-accent" />
    </>
  ),

  /* Three states on one baseline, at three different heights. */
  "multi-state-payroll-registration": (
    <>
      <path d="M8 80h80" />
      <circle cx="24" cy="44" r="9" />
      <path d="M24 53v27" />
      <circle cx="50" cy="26" r="9" className="v-accent" />
      <path d="M50 35v45" className="v-accent" />
      <circle cx="76" cy="52" r="9" />
      <path d="M76 61v19" />
    </>
  ),

  /* The cut-over: out of one set of hands, into another. */
  "handing-over-your-books": (
    <>
      <path d="M16 22v52M16 22h9M16 74h9" />
      <path d="M80 22v52M80 22h-9M80 74h-9" />
      <rect x="30" y="38" width="20" height="20" rx="3" />
      <path d="M56 48h13" className="v-accent" />
      <path d="M63 42l6 6-6 6" className="v-accent" />
    </>
  ),

  /* A parent account and the three under it. The structure is the subject. */
  "chart-of-accounts-that-works": (
    <>
      <rect x="34" y="10" width="28" height="20" rx="3" className="v-accent" />
      <path d="M48 30v12" />
      <path d="M18 42h60M18 42v12M48 42v12M78 42v12" />
      <rect x="6" y="54" width="24" height="20" rx="3" />
      <rect x="36" y="54" width="24" height="20" rx="3" />
      <rect x="66" y="54" width="24" height="20" rx="3" />
    </>
  ),
};

export function ArticleVignette({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const scene = SCENES[slug];
  /*
    A piece without a drawing renders nothing rather than a fallback mark. A
    shared placeholder would appear on several cards at once and read as the
    same article twice, which is worse than an absence.
  */
  if (!scene) return null;

  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      {scene}
    </svg>
  );
}
