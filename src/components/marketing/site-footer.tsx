import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/icons/social-icons";
import {
  industries,
  footerLinks,
  legalLinks,
  navLinks,
  siteConfig,
} from "@/lib/site-config";
import { serviceDetails, servicePath } from "@/lib/service-pages";
import { SiteShell } from "@/components/marketing/site-shell";
import { Separator } from "@/components/ui/separator";

const socialLinks = [
  { href: siteConfig.social.facebook, label: "Facebook", icon: FacebookIcon },
  { href: siteConfig.social.instagram, label: "Instagram", icon: InstagramIcon },
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: LinkedInIcon },
  { href: siteConfig.social.youtube, label: "YouTube", icon: YouTubeIcon },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <SiteShell className="py-10 pb-28 sm:py-12 sm:pb-28 lg:py-14 lg:pb-14">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/">
              <Image
                src="/brand/logo.png"
                alt="Fincera Accounting"
                width={180}
                height={52}
                className="h-11 w-auto"
              />
            </Link>
            {/*
              The first sentence only. `siteConfig.description` is the page
              meta description — three sentences written for a search result,
              which in the footer was the single tallest block on the page and
              said things the columns beside it already list.
            */}
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description.split(". ")[0]}.
            </p>
            <div className="mt-5 flex gap-2">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="h-4 w-4 fill-current" />
                </a>
              ))}
            </div>
            <div className="mt-5 space-y-1.5 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {siteConfig.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                  className="inline-flex min-h-9 items-center transition hover:text-foreground"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-9 items-center break-all transition hover:text-foreground"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="eyebrow text-muted-foreground">Services</p>
              <ul className="mt-3 grid gap-x-6 sm:grid-cols-1 lg:grid-cols-2">
                {serviceDetails.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={servicePath(service.slug)}
                      className="inline-flex min-h-9 items-center text-sm text-muted-foreground transition hover:text-primary lg:min-h-7"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/*
              Industries as an inline set, not a column of eight list items.

              They are not links and never were, so a tall stack of plain text
              styled exactly like the link columns beside it invited eight
              clicks that do nothing. Run inline, they read as the sentence they
              actually are: the kinds of business this firm keeps books for.
            */}
            <div>
              <p className="eyebrow text-muted-foreground">Industries</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {industries.slice(0, 8).join(" · ")}
              </p>
              <p className="mt-5 text-sm text-muted-foreground">
                {siteConfig.hoursDetail.weekdays}
                <br />
                {siteConfig.hoursDetail.weekend}
              </p>
            </div>

            <div>
              <p className="eyebrow text-muted-foreground">Company</p>
              {/*
                One deduplicated list. `navLinks` and `footerLinks` both carry
                /blog, so the column printed Blog twice; merging by href keeps
                whichever label comes first and cannot regress if either list
                gains an overlapping entry later.
              */}
              <ul className="mt-3 grid gap-x-6 sm:grid-cols-1 lg:grid-cols-2">
                {[...navLinks, ...footerLinks, ...legalLinks]
                  .filter(
                    (link, index, all) =>
                      all.findIndex((other) => other.href === link.href) === index
                  )
                  .map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-9 items-center text-sm text-muted-foreground transition hover:text-primary lg:min-h-7"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-6 bg-border" />

        {/*
          Opening hours are already set in the Industries column; printing them
          again here was the same fact twice, forty pixels apart.
        */}
        <div className="font-mono-stat text-xs text-muted-foreground">
          <p>© 2026 {siteConfig.legalName}. All rights reserved.</p>
        </div>
      </SiteShell>
    </footer>
  );
}
