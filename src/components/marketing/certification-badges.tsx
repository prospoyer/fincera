import { certificationBadges } from "@/lib/site-config";
import { BrandBadge } from "@/components/marketing/brand-badge";

export function CertificationBadges() {
  return (
    <div className="mt-12 border-t border-border pt-10">
      <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        Certifications & affiliations
      </p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:gap-5">
        {certificationBadges.map((badge) => (
          <li key={badge.id}>
            <BrandBadge
              src={badge.image}
              alt={badge.name}
              href={badge.href}
              width={badge.width}
              height={badge.height}
              confirmed={badge.confirmed}
            />
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        QuickBooks logo from Intuit brand assets. AICPA and BBB badges shown at
        reduced opacity until memberships are confirmed.
      </p>
    </div>
  );
}
