import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/Button";

const nav = [
  { href: "/", label: "Home" },
  { href: "/watch", label: "Watch" },
  { href: "/books", label: "Books" },
  { href: "/recipes", label: "Recipes" },
  { href: "/blog", label: "Blog" },
  { href: "/gear", label: "Gear" },
  { href: "/shop", label: "Shop" },
  { href: "/work-with-us", label: "Work With Us" }
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navyink-900/10 bg-cream-50/80 backdrop-blur">
      <Container>
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl bg-white ring-1 ring-navyink-900/10 shadow-soft">
              <Image
                src="/brand/logo.svg"
                alt="Little Twin Adventures logo"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-base font-semibold tracking-tight">Little Twin Adventures</div>
              <div className="text-xs text-navyink-700">Warm family stories • Books • Recipes</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-navyink-900 hover:bg-cream-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden sm:flex">
            <ButtonLink href="/contact" variant="secondary">
              Contact
            </ButtonLink>
          </div>
        </div>

        <nav className="-mx-2 flex gap-1 overflow-auto pb-3 lg:hidden" aria-label="Primary mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-xl bg-white px-3 py-2 text-sm font-semibold text-navyink-900 ring-1 ring-navyink-900/10"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-xl bg-tealsoft-600 px-3 py-2 text-sm font-semibold text-white"
          >
            Contact
          </Link>
        </nav>
      </Container>
    </header>
  );
}
