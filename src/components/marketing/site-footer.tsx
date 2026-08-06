import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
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
      <SiteShell className="py-12 pb-28 sm:py-16 sm:pb-28 lg:py-20 lg:pb-20">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="h-4 w-4 fill-current" />
                </a>
              ))}
            </div>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {siteConfig.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                  className="transition hover:text-foreground"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition hover:text-foreground"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="eyebrow text-muted-foreground">Services</p>
              <ul className="mt-4 space-y-2">
                {serviceDetails.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={servicePath(service.slug)}
                      className="text-sm text-muted-foreground transition hover:text-primary"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-muted-foreground">Industries</p>
              <ul className="mt-4 space-y-2">
                {industries.slice(0, 8).map((industry) => (
                  <li key={industry}>
                    <span className="text-sm text-muted-foreground">
                      {industry}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                {siteConfig.hoursDetail.weekdays}
                <br />
                {siteConfig.hoursDetail.thursday}
                <br />
                {siteConfig.hoursDetail.weekend}
              </p>
            </div>

            <div>
              <p className="eyebrow text-muted-foreground">Company</p>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-primary"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </li>
                ))}
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-border" />

        <div className="font-mono-stat flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.legalName}. All rights reserved.</p>
          <p>{siteConfig.hours}</p>
        </div>
      </SiteShell>
    </footer>
  );
}
