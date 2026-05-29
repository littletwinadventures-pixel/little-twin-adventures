import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Contact Little Twin Adventures for partnerships, questions, or friendly hellos.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Contact"
          subtitle={
            <>
              For partnerships, please include timeline, deliverables, and budget range. Prefer email? Reach us at{" "}
              <a className="font-semibold text-tealsoft-600 hover:underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              .
            </>
          }
        />
        <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-10">
          <ContactForm />
        </div>
      </Container>
    </div>
  );
}

