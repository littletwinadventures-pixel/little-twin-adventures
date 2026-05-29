import Link from "next/link";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-navyink-900/10 bg-cream-50">
      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-3">
          <div className="space-y-3">
            <div className="font-display text-lg font-semibold">Little Twin Adventures</div>
            <p className="text-sm leading-relaxed text-navyink-700">
              Twin life, silly dogs, storybook adventures, and the beautiful chaos of family.
            </p>
            <p className="text-sm text-navyink-700">
              Contact:{" "}
              <a className="font-semibold text-tealsoft-600 hover:underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-navyink-900">Explore</div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link className="text-navyink-700 hover:text-navyink-900" href="/about">
                About
              </Link>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/watch">
                Watch
              </Link>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/books">
                Books
              </Link>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/recipes">
                Recipes
              </Link>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/blog">
                Blog
              </Link>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/gear">
                Gear
              </Link>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/shop">
                Shop
              </Link>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/work-with-us">
                Work With Us
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-navyink-900">Social</div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a className="text-navyink-700 hover:text-navyink-900" href={siteConfig.socials.youtube}>
                YouTube
              </a>
              <a className="text-navyink-700 hover:text-navyink-900" href={siteConfig.socials.tiktok}>
                TikTok
              </a>
              <a className="text-navyink-700 hover:text-navyink-900" href={siteConfig.socials.instagram}>
                Instagram
              </a>
              <a className="text-navyink-700 hover:text-navyink-900" href={siteConfig.socials.facebook}>
                Facebook
              </a>
            </div>
            <div className="pt-2 text-sm">
              <Link className="text-navyink-700 hover:text-navyink-900" href="/affiliate-disclosure">
                Affiliate disclosure
              </Link>
              <span className="text-navyink-700"> • </span>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/privacy">
                Privacy
              </Link>
              <span className="text-navyink-700"> • </span>
              <Link className="text-navyink-700 hover:text-navyink-900" href="/terms">
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-navyink-900/10 py-6 text-sm text-navyink-700">
          © {new Date().getFullYear()} Little Twin Adventures. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

