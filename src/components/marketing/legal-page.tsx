import type { ReactNode } from "react";
import { SiteShell } from "@/components/marketing/site-shell";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export type LegalSection = {
  heading: string;
  paragraphs?: ReactNode[];
  list?: ReactNode[];
};

/**
 * Shared layout for the legal pages: privacy, cookies, terms, disclaimer and
 * accessibility. One component so the five read as a set, and so a change to
 * the layout is made once rather than five times.
 */
export function LegalPage({
  title,
  path,
  updated,
  intro,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  intro?: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: title, path },
        ]}
      />
      <div className="hero-ambient border-b border-border" />

      <section className="section-pad">
        <SiteShell narrow>
          <h1 className="display-lg mt-4 font-display text-balance">{title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: {updated}
          </p>
          {intro ? (
            <p className="prose-width mt-8 text-base leading-relaxed text-muted-foreground">
              {intro}
            </p>
          ) : null}

          <div className="prose-width mt-10 divide-y divide-border border-y border-border text-base leading-relaxed text-muted-foreground">
            {sections.map((section) => (
              <section key={section.heading} className="py-8">
                <h2 className="font-display text-2xl text-foreground">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph, index) => (
                  <p key={index} className="mt-3">
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="mt-4 space-y-2.5">
                    {section.list.map((item, index) => (
                      <li key={index} className="flex gap-3">
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </SiteShell>
      </section>
    </>
  );
}

/** A mailto link styled for the legal pages. */
export function LegalEmail({ email }: { email: string }) {
  return (
    <a
      href={`mailto:${email}`}
      className="text-foreground underline-offset-4 hover:underline"
    >
      {email}
    </a>
  );
}
