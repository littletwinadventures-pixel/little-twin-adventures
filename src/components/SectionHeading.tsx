import type { ReactNode } from "react";

export function SectionHeading(props: { title: string; subtitle?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-2">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-navyink-900 sm:text-3xl">
        {props.title}
      </h2>
      {props.subtitle ? (
        <div className="max-w-2xl text-sm leading-relaxed text-navyink-700 sm:text-base">
          {props.subtitle}
        </div>
      ) : null}
    </div>
  );
}

