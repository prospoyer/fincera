import { cn } from "@/lib/utils";

/**
 * Drawn vignettes for the onboarding steps.
 *
 * The client asked for "pictures" alongside the timeline. There are no
 * photographs of this work that would not be stock — a stranger at a laptop
 * says nothing about a close calendar, and an accounting firm is the last
 * business that should decorate itself with people it has never met. These are
 * line drawings of the actual artefact each step produces: a call, a set of
 * books being read, a person joining, a system being tightened, a repeating
 * cycle.
 *
 * All five share one grammar — 1.6 stroke on a 96-unit square, the same corner
 * radius, gold reserved for the one element the step is about — so the row
 * reads as a set rather than five clip-art choices.
 */

const SCENES: Record<number, React.ReactNode> = {
  // 01 Discovery — a call, two voices, one question mark of a curve
  0: (
    <>
      <rect x="14" y="24" width="42" height="32" rx="4" />
      <path d="M26 56v8l12-8" />
      <rect x="46" y="42" width="36" height="28" rx="4" className="v-accent" />
      <path d="M70 70v7l-10-7" className="v-accent" />
    </>
  ),
  // 02 Access & diagnosis — the existing books, read
  1: (
    <>
      <rect x="18" y="16" width="60" height="64" rx="4" />
      <path d="M30 32h36M30 44h36M30 56h22" />
      <circle cx="62" cy="62" r="13" className="v-accent" />
      <path d="M71.5 71.5 82 82" className="v-accent" />
    </>
  ),
  // 03 Meet your accountant — the person, and the one thing they carry
  2: (
    <>
      <circle cx="48" cy="32" r="13" className="v-accent" />
      <path d="M22 80a26 26 0 0 1 52 0" />
      <path d="M62 58h20M72 48v20" />
    </>
  ),
  // 04 Stabilize the system — parts brought into alignment
  3: (
    <>
      <rect x="14" y="20" width="26" height="26" rx="4" />
      <rect x="56" y="20" width="26" height="26" rx="4" />
      <rect x="35" y="56" width="26" height="26" rx="4" className="v-accent" />
      <path d="M27 46v6h42v-6" />
      <path d="M48 52v4" />
    </>
  ),
  // 05 Ongoing partnership — the cycle, and the date it lands on
  4: (
    <>
      <path d="M78 48a30 30 0 1 1-9-21" />
      <path d="M70 12v16H54" />
      <circle cx="48" cy="48" r="9" className="v-accent" />
    </>
  ),
};

export function StepVignette({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  const scene = SCENES[index];
  if (!scene) return null;

  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      focusable="false"
      className={cn("step-vignette h-full w-full", className)}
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
