export const GOOGLE_MAPS_REVIEWS_URL =
  "https://www.google.com/maps/place/Fincera+Accounting/@40.745264,-73.988382,17z/data=!3m1!5s0x89c259a60f43ee5f:0x1bc56a0e8bbfa86b!4m8!3m7!1s0x89c259070d440705:0x354cb99446a10760!8m2!3d40.745264!4d-73.988382!9m1!1b1!16s%2Fg%2F11wyb014p5?entry=ttu";

/*
  Client type, assigned ONLY where the review's own words or its `role` say so.

  Rules this file is held to:
  - A segment is evidence, not a guess. If the reviewer does not tell us what
    kind of outfit they run, the review is `general` and stays that way.
  - `property-management` is declared and currently has zero members. Nothing
    in the fourteen reviews mentions property, real estate, tenants, units,
    leases or rent. Robert Kurland's "five companies that I manage" is the
    nearest miss and it is multi-entity, not property management — he never
    says what those companies do. The id stays in the union so a genuine
    property-management review can be filed here the day one arrives; every
    count and every tab below is derived, so the segment appears on its own
    the moment it has a member and stays invisible until then.
*/
export type ReviewSegment =
  | "small-business"
  | "ecommerce"
  | "nonprofit"
  | "multi-entity"
  | "property-management"
  | "general";

export type GoogleReview = {
  id: string;
  author: string;
  quote: string;
  role?: string;
  relativeDate: string;
  rating: 5;
  /** See ReviewSegment — evidenced from `quote` or `role`, never inferred. */
  segment: ReviewSegment;
};

/** Verified Google reviews for Fincera Accounting (formerly listed as Stellar Accounting). */
export const googleReviews: GoogleReview[] = [
  {
    id: "scott-burch",
    author: "Scott Burch",
    quote:
      "I was so stressed about my company finance until I met Stellar Accounting—they are professional, reliable, and true team players. They answered all my questions and cleared all my worries about QuickBooks. My accounting has never been better. Thank you Stellar Accounting.",
    relativeDate: "a year ago",
    rating: 5,
    // "my company" and QuickBooks — no industry, no size, no stage.
    segment: "general",
  },
  {
    id: "rafay-ashraf",
    author: "Rafay Ashraf",
    quote:
      "We hired them for a short term project for bookkeeping catch up work. They were so professional that now they handle our full accounting function at very reasonable rates.",
    relativeDate: "a year ago",
    rating: 5,
    // Catch-up work then full outsourcing. Nothing about what the business does.
    segment: "general",
  },
  {
    id: "ron-waltz",
    author: "Ron Waltz",
    role: "Small business owner",
    quote:
      "Stellar has been a great organization to work with. Key is their responsiveness and follow through and accuracy, which is important as I am a small business. They give a lot for a very fair price.",
    relativeDate: "a year ago",
    rating: 5,
    // "I am a small business", stated in the review and in the role.
    segment: "small-business",
  },
  {
    id: "arthur-tracy-cutler",
    author: "Arthur and Tracy Cutler",
    role: "Nonprofit President & CEO",
    quote:
      "As a nonprofit President & CEO, we needed a bookkeeper who understood our unique needs. Hamza's team has been incredible. They're knowledgeable, reliable, and always go the extra mile. Highly recommend their nonprofit bookkeeping services.",
    relativeDate: "a year ago",
    rating: 5,
    // "As a nonprofit President & CEO" — stated outright.
    segment: "nonprofit",
  },
  {
    id: "rana-mujtaba",
    author: "Rana mujtaba",
    role: "E-commerce operator",
    quote:
      "Running an eCommerce store means handling hundreds of transactions every day, which can make bookkeeping a nightmare. Ever since Hamza's team took over, it's been a game-changer. They truly understand the ins and outs of eCommerce, and their detailed yet easy-to-read reports give me complete clarity over my finances. For the first time, I feel fully in control of my numbers—and that peace of mind is priceless.",
    relativeDate: "a year ago",
    rating: 5,
    // "Running an eCommerce store" — stated outright.
    segment: "ecommerce",
  },
  {
    id: "muhammad-umar",
    author: "Muhammad Umar",
    role: "Small business owner",
    quote:
      "I was so stressed trying to handle my books while running my small business. Then I found Hamza and his team. They're amazing! Everything is done online, so I don't have to worry about meeting in person. Hamza explained everything so clearly, and now my books are always up-to-date. I finally have time to focus on my business instead of stressing over numbers. Great team.",
    relativeDate: "a year ago",
    rating: 5,
    // "running my small business", stated in the review and in the role.
    segment: "small-business",
  },
  {
    id: "muhammad-adil",
    author: "muhammad adil",
    quote:
      "I was nervous about hiring someone online, but Hamza and his team made it so easy! They're super responsive, and my books have never been cleaner. Highly recommend their remote bookkeeping services!",
    relativeDate: "a year ago",
    rating: 5,
    // About remote delivery, not about the business behind the books.
    segment: "general",
  },
  {
    id: "h-s",
    author: "H S",
    quote:
      "I was drowning in paperwork when a friend recommended Hamza's remote bookkeeping services, and it's been a game-changer. They're quick, accurate, and always available when I need them. Hamza even helped me save on taxes last year. If you're looking for reliable remote bookkeepers, this is the team!",
    relativeDate: "a year ago",
    rating: 5,
    // Remote bookkeeping and tax. No industry stated.
    segment: "general",
  },
  {
    id: "robert-kurland",
    author: "Robert Kurland",
    quote:
      "I hired Stellar Accounting to help me close the books on one of the five companies that I manage. They are very professional, reasonably priced, and once they completed that scope of work, I've now given them two more companies to assist me with.",
    relativeDate: "a year ago",
    rating: 5,
    // "one of the five companies that I manage" — a books-across-entities
    // client. He never says what the companies do, so this is multi-entity
    // and explicitly NOT property management.
    segment: "multi-entity",
  },
  {
    id: "mussa-kashif",
    author: "Mussa Kashif",
    role: "Independent contractor",
    quote:
      "As an independent contractor, I needed a bookkeeper who understood my unique needs. The Stellar Accounting team has been incredible—they're fast, accurate, and always available to answer my questions.",
    relativeDate: "a year ago",
    rating: 5,
    // "As an independent contractor" — a one-person business, filed with the
    // other owner-operators. The card shows his own words for the role, so
    // the label never stands in for what he actually said.
    segment: "small-business",
  },
  {
    id: "sam-samsonov",
    author: "Sam Samsonov",
    quote:
      "Hamza and Julia were very quick and responsive. They were able get to my budget and get the work done fast and efficiently.",
    relativeDate: "a year ago",
    rating: 5,
    // Speed and budget. Nothing about the business.
    segment: "general",
  },
  {
    id: "michael-spooner",
    author: "Michael Spooner",
    quote:
      "Exceptional bookkeeping services company that has significantly saved us time by keeping up with records. Highly recommended for bookkeeping!",
    relativeDate: "a year ago",
    rating: 5,
    // "us" implies a team; that is not a client type.
    segment: "general",
  },
  {
    id: "silver-bullet",
    author: "Silver Bullet Holdings Inc.",
    quote: "Good work. No problems. Would recommend.",
    relativeDate: "a year ago",
    rating: 5,
    // "Holdings Inc." is a company name, not a statement about their books.
    // Reading multi-entity into a suffix would be inference, not evidence.
    segment: "general",
  },
  {
    id: "ravinell-wilson",
    author: "Ravinell Wilson",
    quote: "Service WAY beyond my expectations! Thank you, thank you!",
    relativeDate: "a year ago",
    rating: 5,
    segment: "general",
  },
];

/*
  Derived from the reviews we actually publish, never hand-written.

  These numbers feed AggregateRating in two JSON-LD blocks as well as the
  visible counts. A hard-coded 15 against a 14-entry array meant /reviews
  rendered 14 cards under a "15 verified reviews" heading and the structured
  data overstated reviewCount. Deriving keeps the claim equal to the evidence
  and self-corrects whenever a review is added or removed.
*/
const ratingCounts = googleReviews.reduce<Record<number, number>>(
  (acc, review) => {
    acc[review.rating] = (acc[review.rating] ?? 0) + 1;
    return acc;
  },
  {}
);

export const googleReviewStats = {
  rating:
    Math.round(
      (googleReviews.reduce((sum, r) => sum + r.rating, 0) /
        googleReviews.length) *
        10
    ) / 10,
  count: googleReviews.length,
  distribution: {
    5: ratingCounts[5] ?? 0,
    4: ratingCounts[4] ?? 0,
    3: ratingCounts[3] ?? 0,
    2: ratingCounts[2] ?? 0,
    1: ratingCounts[1] ?? 0,
  },
} as const;

/*
  Segment presentation. `blurb` describes the reviewers, not the practice —
  it may only restate what people in that bucket said about themselves, and
  it is kept under ~34 characters so it holds one line at 320px and the
  filter control never changes height when the reader switches.
*/
export const reviewSegmentMeta: Record<
  ReviewSegment,
  { label: string; blurb: string }
> = {
  "small-business": {
    label: "Small business",
    blurb: "Owner-operators and contractors.",
  },
  ecommerce: {
    label: "E-commerce",
    blurb: "Clients running an online store.",
  },
  nonprofit: {
    label: "Nonprofit",
    blurb: "Clients running a nonprofit.",
  },
  "multi-entity": {
    label: "Multi-entity",
    blurb: "Books across several companies.",
  },
  "property-management": {
    label: "Property management",
    blurb: "Clients managing rental property.",
  },
  general: {
    label: "General",
    blurb: "No client type stated in the review.",
  },
};

/**
 * Tab order. `general` is deliberately absent: it is the absence of evidence,
 * not a kind of business, so those reviews appear under "All" and nowhere else.
 */
const SEGMENT_ORDER = [
  "small-business",
  "ecommerce",
  "nonprofit",
  "multi-entity",
  "property-management",
] as const satisfies readonly ReviewSegment[];

/**
 * Exhaustive by construction: add a segment to the union and TypeScript
 * demands a bucket for it here.
 */
export const reviewsBySegment = googleReviews.reduce<
  Record<ReviewSegment, GoogleReview[]>
>(
  (acc, review) => {
    acc[review.segment].push(review);
    return acc;
  },
  {
    "small-business": [],
    ecommerce: [],
    nonprofit: [],
    "multi-entity": [],
    "property-management": [],
    general: [],
  }
);

export type ReviewSegmentSummary = {
  id: ReviewSegment;
  label: string;
  blurb: string;
  reviews: GoogleReview[];
};

/** Every declared segment in tab order, empty ones included. */
export const reviewSegmentSummaries: ReviewSegmentSummary[] = SEGMENT_ORDER.map(
  (id) => ({ id, ...reviewSegmentMeta[id], reviews: reviewsBySegment[id] })
);

/**
 * What a filter UI should offer. An unevidenced segment has no reviews, so it
 * has no tab — the alternative is a tab that promises a client type we cannot
 * show a single review for.
 */
export const populatedReviewSegments = reviewSegmentSummaries.filter(
  (segment) => segment.reviews.length > 0
);
