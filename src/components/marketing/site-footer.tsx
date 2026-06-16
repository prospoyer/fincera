import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { industries, navLinks, services, siteConfig } from "@/lib/site-config";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-ink grain">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="font-display text-3xl tracking-tight">
              Fincera
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                {siteConfig.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-copper" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                  className="transition hover:text-foreground"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-copper" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition hover:text-foreground"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono-stat text-[11px] uppercase tracking-[0.2em] text-copper">
                Services
              </h3>
              <ul className="mt-4 space-y-2">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href="/services"
                      className="text-sm text-muted-foreground transition hover:text-foreground"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-stat text-[11px] uppercase tracking-[0.2em] text-copper">
                Industries
              </h3>
              <ul className="mt-4 space-y-2">
                {industries.slice(0, 6).map((industry) => (
                  <li key={industry}>
                    <span className="text-sm text-muted-foreground">
                      {industry}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-stat text-[11px] uppercase tracking-[0.2em] text-copper">
                Company
              </h3>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-border" />

        <div className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p className="font-mono-stat text-xs uppercase tracking-[0.16em]">
            Mon–Fri · 8am–6pm ET
          </p>
        </div>
      </div>
    </footer>
  );
}
