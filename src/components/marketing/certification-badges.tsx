import { certificationBadges } from "@/lib/site-config";
import { BrandBadge } from "@/components/marketing/brand-badge";

export function CertificationBadges() {
  const confirmed = certificationBadges.filter((badge) => badge.confirmed);

  return (
    <div className="mt-12 border-t border-border pt-10">
      <p className="text-sm font-medium text-muted-foreground">
        Credentials we stand behind
      </p>
      <ul className="mt-8 flex flex-wrap items-center gap-4 lg:gap-5">
        {confirmed.map((badge) => (
          <li key={badge.id}>
            <BrandBadge
              src={badge.image}
              alt={badge.name}
              href={badge.href}
              width={badge.width}
              height={badge.height}
              confirmed
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
