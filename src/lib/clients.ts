/**
 * The client roster shown in the logo rail.
 *
 * Two rules hold this file honest:
 *
 * 1. A logo only appears here once the client has given permission to be named
 *    publicly. An accounting firm's whole pitch is that it can be trusted with
 *    a confidence, so a client logo shown without consent damages the thing the
 *    page is selling.
 * 2. Until a real mark arrives, its slot is filled by an abstract placeholder
 *    with no invented company name or wordmark. The rail then has its final
 *    geometry — spacing, optical sizing, marquee track length — and swapping in
 *    a real logo is a one-line change here rather than a layout revision.
 *
 * `placeholders` are visible in development so the design can be reviewed, and
 * hidden in production so nothing unowned ever reaches a visitor. Flip
 * `SHOW_PLACEHOLDERS_IN_PRODUCTION` only if the client explicitly wants the
 * stand-in marks live.
 */

export type ClientLogo = {
  id: string;
  /** The client's name. Used as alt text and as the `title` on hover. */
  name: string;
  /** Path under /public. */
  image: string;
  /** Intrinsic size, so Next/Image reserves the box and CLS stays at 0. */
  width: number;
  height: number;
  /** True until a real mark and written permission are both in hand. */
  placeholder?: boolean;
};

const SHOW_PLACEHOLDERS_IN_PRODUCTION = false;

/*
  Six slots, because the rail's marquee needs a track wider than the viewport
  before it can loop without a visible gap, and six at 132px plus gaps clears
  1920 in two copies.
*/
const roster: ClientLogo[] = [
  {
    id: "placeholder-1",
    name: "Client logo placeholder",
    image: "/clients/placeholder-1.svg",
    width: 132,
    height: 48,
    placeholder: true,
  },
  {
    id: "placeholder-2",
    name: "Client logo placeholder",
    image: "/clients/placeholder-2.svg",
    width: 132,
    height: 48,
    placeholder: true,
  },
  {
    id: "placeholder-3",
    name: "Client logo placeholder",
    image: "/clients/placeholder-3.svg",
    width: 132,
    height: 48,
    placeholder: true,
  },
  {
    id: "placeholder-4",
    name: "Client logo placeholder",
    image: "/clients/placeholder-4.svg",
    width: 132,
    height: 48,
    placeholder: true,
  },
  {
    id: "placeholder-5",
    name: "Client logo placeholder",
    image: "/clients/placeholder-5.svg",
    width: 132,
    height: 48,
    placeholder: true,
  },
  {
    id: "placeholder-6",
    name: "Client logo placeholder",
    image: "/clients/placeholder-6.svg",
    width: 132,
    height: 48,
    placeholder: true,
  },
];

const isProduction = process.env.NODE_ENV === "production";

export const clientLogos: ClientLogo[] = roster.filter(
  (logo) =>
    !logo.placeholder || !isProduction || SHOW_PLACEHOLDERS_IN_PRODUCTION
);

/** True once at least one real, permissioned client mark is in the roster. */
export const hasRealClientLogos = roster.some((logo) => !logo.placeholder);
