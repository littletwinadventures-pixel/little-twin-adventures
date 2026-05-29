import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy policy placeholder for Little Twin Adventures.",
  path: "/privacy"
});

export default function PrivacyPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading title="Privacy Policy" subtitle="Placeholder policy — replace with your finalized legal copy." />
        <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-10">
          <div className="space-y-4 text-sm leading-relaxed text-navyink-700 sm:text-base">
            <p>
              TODO: Add your official privacy policy. This site may collect information you choose to provide (for
              example, email signup or contact form submissions).
            </p>
            <p>
              Recommended sections: information collected, cookies/analytics, email list provider, how to request
              deletion, and contact email for privacy questions.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

