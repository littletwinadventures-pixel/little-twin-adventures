import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/Button";

export function CTASection(props: {
  eyebrow?: string;
  title: string;
  description: ReactNode;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              {props.eyebrow ? (
                <div className="text-xs font-semibold uppercase tracking-wider text-tealsoft-600">
                  {props.eyebrow}
                </div>
              ) : null}
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {props.title}
              </h3>
              <div className="mt-3 text-sm leading-relaxed text-navyink-700 sm:text-base">{props.description}</div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={props.primaryCta.href}>{props.primaryCta.label}</ButtonLink>
              {props.secondaryCta ? (
                <ButtonLink href={props.secondaryCta.href} variant="secondary">
                  {props.secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

