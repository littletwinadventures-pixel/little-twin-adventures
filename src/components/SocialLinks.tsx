import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/site";

const socials = [
  {
    label: "YouTube",
    description: "Shorts, storytime, and cozy family moments",
    href: siteConfig.socials.youtube
  },
  { label: "TikTok", description: "Twin life in real time (and dog chaos)", href: siteConfig.socials.tiktok },
  { label: "Instagram", description: "Little snapshots from our everyday", href: siteConfig.socials.instagram },
  { label: "Facebook", description: "Updates, links, and family favorites", href: siteConfig.socials.facebook }
] as const;

export function SocialLinks() {
  return (
    <section className="py-6 sm:py-10">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s) => (
            s.href === "#" ? (
              <div
                key={s.label}
                className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-navyink-900/10"
                aria-label={`${s.label} coming soon`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-display text-lg font-semibold">{s.label}</div>
                  <span className="text-sm font-semibold text-navyink-700">Coming soon</span>
                </div>
                <div className="mt-2 text-sm leading-relaxed text-navyink-700">{s.description}</div>
              </div>
            ) : (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-navyink-900/10 transition hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <div className="font-display text-lg font-semibold">{s.label}</div>
                  <span className="text-sm font-semibold text-tealsoft-600">Visit →</span>
                </div>
                <div className="mt-2 text-sm leading-relaxed text-navyink-700">{s.description}</div>
              </a>
            )
          ))}
        </div>
      </Container>
    </section>
  );
}
